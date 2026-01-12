import { Injectable, NgZone } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription, fromEvent, merge, timer, Subject } from 'rxjs';
import { switchMap, throttleTime, takeUntil, startWith } from 'rxjs/operators';
import { LoginPageService } from '../../authentication/login-page/login-page.service'; // Adjust path as needed

@Injectable({
  providedIn: 'root'
})
export class InactivityService {
  private readonly INACTIVITY_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes
  // private readonly INACTIVITY_TIMEOUT_MS = 10 * 1000; // For testing (10 seconds)

  private timerSubscription: Subscription | undefined;
  private userActivitySubscription: Subscription | undefined;

  private stopActivityCheck$ = new Subject<void>();

  constructor(
    private loginPageService: LoginPageService,
    private router: Router,
    private ngZone: NgZone // NgZone to run timers outside Angular zone for performance
  ) {}

  startWatching(): void {
    this.stopActivityCheck$.next(); // Stop any previous watchers
    this.stopActivityCheck$ = new Subject<void>(); // Recreate for current watching session

    // Events that count as user activity
    const activityEvents$ = merge(
      fromEvent(document, 'mousemove'),
      fromEvent(document, 'mousedown'),
      fromEvent(document, 'keypress'),
      fromEvent(document, 'scroll'),
      fromEvent(document, 'touchstart')
    ).pipe(
      throttleTime(500, undefined, { leading: true, trailing: true }), // Throttle events to avoid excessive checks
      takeUntil(this.stopActivityCheck$) // Stop listening when stopWatching is called
    );

    this.ngZone.runOutsideAngular(() => {
      this.timerSubscription = activityEvents$.pipe(
        startWith(null), // Start immediately to set up the initial timer
        switchMap(() => timer(this.INACTIVITY_TIMEOUT_MS)),
        takeUntil(this.stopActivityCheck$) // Stop timer when stopWatching is called
      ).subscribe(() => {
        this.ngZone.run(() => {
          console.log('User inactive for 30 minutes. Logging out.');
          this.loginPageService.logout();
          this.router.navigate(['/login'], { queryParams: { reason: 'session_expired' } });
        });
      });
    });

    // Keep an explicit activity subscription to ensure events are captured if needed for debugging
    // or if timerSubscription itself is not enough to keep the activityEvents$ hot.
    this.userActivitySubscription = activityEvents$.subscribe(); 
  }

  stopWatching(): void {
    this.stopActivityCheck$.next();
    this.stopActivityCheck$.complete();
    // Subscriptions are completed via takeUntil, no need to explicitly unsubscribe if pipe is well-formed.
    // if (this.timerSubscription) {
    //   this.timerSubscription.unsubscribe();
    // }
    // if (this.userActivitySubscription) {
    //   this.userActivitySubscription.unsubscribe();
    // }
  }
} 