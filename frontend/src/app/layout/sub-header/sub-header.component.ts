import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { Observable, Subscription } from 'rxjs';
import { filter, map, switchMap, startWith } from 'rxjs/operators';
import { SubHeaderService } from '../../core/services/sub-header.service';

@Component({
  selector: 'app-sub-header',
  standalone: false,
  templateUrl: './sub-header.component.html',
  styleUrls: ['./sub-header.component.scss']
})
export class SubHeaderComponent implements OnInit, OnDestroy {
  currentScreenName$: Observable<string>;
  private routerSubscription: Subscription;

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private subHeaderService: SubHeaderService
  ) {
    this.currentScreenName$ = this.subHeaderService.currentPageTitle;

    this.routerSubscription = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      startWith(null),
      map(() => {
        let route = this.activatedRoute;
        while (route.firstChild) {
          route = route.firstChild;
        }
        return route;
      }),
      switchMap(route => route.data),
      map(data => data['title'])
    ).subscribe(title => {
      if (title) {
        this.subHeaderService.updatePageTitle(title);
      }
    });
  }

  ngOnInit(): void {}

  ngOnDestroy(): void {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }
} 