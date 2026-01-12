import { Component, OnInit, OnDestroy, AfterViewInit, ElementRef, ViewChild, Renderer2 } from '@angular/core';
import { SidebarStateService } from './core/sidebar-state.service';
import { Subscription, Observable, combineLatest } from 'rxjs';
import { filter, map, startWith, tap } from 'rxjs/operators';
import { TopnavbarModule } from './layout/topnavbar/topnavbar.module';
import { SidebarModule } from './layout/sidebar/sidebar.module';
import { SubHeaderModule } from './layout/sub-header/sub-header.module';
import { RouterModule, RouterOutlet, Router, NavigationEnd, Event as RouterEvent } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LoginPageService } from './authentication/login-page/login-page.service';
import { InactivityService } from './core/services/inactivity.service';

// Snackbar imports
import { SnackbarService } from './core/snackbar/snackbar.service';
import { SnackbarMessage } from './core/snackbar/snackbar.model';

const HIDE_ANIMATION_DURATION = 400; // Corresponds to animation-duration for snackbar-hide

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    TopnavbarModule,
    SidebarModule,
    SubHeaderModule,
    RouterModule,
    RouterOutlet
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy, AfterViewInit {
  isSidebarCurrentlyExpanded: boolean = true;
  showLayout$!: Observable<boolean>;

  private subscriptions = new Subscription();

  // Snackbar properties
  currentSnackbarMessage: SnackbarMessage | null = null;
  isSnackbarCurrentlyVisible: boolean = false;
  isSnackbarCurrentlyHiding: boolean = false;
  @ViewChild('snackbarRadio') snackbarRadioRef!: ElementRef<HTMLInputElement>;
  private autoHideTimeoutId: any;
  private finishHideTimeoutId: any;

  constructor(
    private sidebarStateService: SidebarStateService,
    private loginPageService: LoginPageService,
    private router: Router,
    private inactivityService: InactivityService,
    private snackbarService: SnackbarService,
    private renderer: Renderer2
  ) { }

  ngOnInit() {
    this.subscriptions.add(
      this.sidebarStateService.isExpanded$.subscribe(
        isExpanded => {
          this.isSidebarCurrentlyExpanded = isExpanded;
        }
      )
    );

    const currentUrl$ = this.router.events.pipe(
      filter((event: RouterEvent): event is NavigationEnd => event instanceof NavigationEnd),
      map((event: NavigationEnd) => event.urlAfterRedirects),
      startWith(this.router.url)
    );

    this.showLayout$ = combineLatest([
      currentUrl$,
      this.loginPageService.isAuthenticated$
    ]).pipe(
      map(([url, isAuthenticated]) => {
        const isOnLoginPage = url.startsWith('/login');
        if (isOnLoginPage) {
          this.inactivityService.stopWatching();
          return false;
        }
        if (isAuthenticated) {
          this.inactivityService.startWatching();
        } else {
          this.inactivityService.stopWatching();
        }
        // Force layout to show if not on login page, effectively bypassing auth check for layout visibility
        return !isOnLoginPage;
      })
    );

    this.subscriptions.add(this.showLayout$.subscribe());

    this.subscriptions.add(
      this.snackbarService.message$.subscribe(message => {
        clearTimeout(this.autoHideTimeoutId);
        clearTimeout(this.finishHideTimeoutId); // Clear any pending final hide

        if (message) {
          this.currentSnackbarMessage = message; // Set message content
          this.isSnackbarCurrentlyHiding = false; // Ensure not in hiding state
          this.isSnackbarCurrentlyVisible = true; // Trigger visibility (and show animation via CSS)

          if (this.snackbarRadioRef?.nativeElement) {
            this.renderer.setProperty(this.snackbarRadioRef.nativeElement, 'checked', false);
          }

          this.autoHideTimeoutId = setTimeout(() => {
            this.initiateHideSnackbar();
          }, 3000 + 800 + 800); // Visibility duration + animation-delay + animation-duration
        } else {
          // If message becomes null directly from service, initiate hide if it was visible
          if (this.isSnackbarCurrentlyVisible) {
            this.initiateHideSnackbar();
          } else {
            // If it wasn't visible, just ensure states are reset
            this.currentSnackbarMessage = null;
            this.isSnackbarCurrentlyVisible = false;
            this.isSnackbarCurrentlyHiding = false;
          }
        }
      })
    );
  }

  ngAfterViewInit(): void {
    this.subscriptions.add(
      this.snackbarService.message$.subscribe(message => {
        clearTimeout(this.autoHideTimeoutId);
        this.currentSnackbarMessage = message;

        if (message) {
          if (this.snackbarRadioRef?.nativeElement) {
            this.renderer.setProperty(this.snackbarRadioRef.nativeElement, 'checked', false);
          }

          this.autoHideTimeoutId = setTimeout(() => {
            this.hideSnackbar();
          }, 3000 + 1600);

        } else {
          this.checkRadioToHide();
        }
      })
    );
  }

  private checkRadioToHide(): void {
    if (this.snackbarRadioRef?.nativeElement && !this.snackbarRadioRef.nativeElement.checked) {
      this.renderer.setProperty(this.snackbarRadioRef.nativeElement, 'checked', true);
    }
  }

  private hideSnackbar(): void {
    this.checkRadioToHide();
    if (this.currentSnackbarMessage !== null) {
      this.snackbarService.hide();
    }
  }

  onSnackbarDismiss(): void {
    if (this.snackbarRadioRef?.nativeElement?.checked) {
      clearTimeout(this.autoHideTimeoutId);
      if (this.currentSnackbarMessage !== null) {
        this.snackbarService.hide();
      }
    } else {
      if (this.currentSnackbarMessage) {
        clearTimeout(this.autoHideTimeoutId);
        this.autoHideTimeoutId = setTimeout(() => {
          this.hideSnackbar();
        }, 3000 + 1600);
      }
    }
  }

  private initiateHideSnackbar(): void {
    if (!this.isSnackbarCurrentlyVisible) return; // Already hidden or hiding

    clearTimeout(this.autoHideTimeoutId); // Stop auto-hide if manually triggered
    this.isSnackbarCurrentlyHiding = true; // Add class to trigger hide animation
    // isSnackbarCurrentlyVisible remains true during animation, then false after

    if (this.snackbarRadioRef?.nativeElement && !this.snackbarRadioRef.nativeElement.checked) {
      this.renderer.setProperty(this.snackbarRadioRef.nativeElement, 'checked', true);
    }

    this.finishHideTimeoutId = setTimeout(() => {
      this.isSnackbarCurrentlyVisible = false; // Remove from DOM flow / make invisible
      this.isSnackbarCurrentlyHiding = false;  // Reset hiding state
      this.currentSnackbarMessage = null;    // Clear content
      // Inform service if this hide wasn't initiated by service setting message to null
      if (this.snackbarService.getCurrentMessage()) { // Helper method needed in service or check behavior subject
        this.snackbarService.hide();
      }
    }, HIDE_ANIMATION_DURATION);
  }

  onSnackbarDismissByUser(): void {
    if (this.snackbarRadioRef?.nativeElement?.checked) {
      this.initiateHideSnackbar();
    }
  }

  ngOnDestroy() {
    this.inactivityService.stopWatching();
    this.subscriptions.unsubscribe();
    clearTimeout(this.autoHideTimeoutId);
    clearTimeout(this.finishHideTimeoutId);
  }
}
