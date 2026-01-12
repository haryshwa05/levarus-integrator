import { Component, OnInit, OnDestroy } from '@angular/core';
import { SidebarLink } from './sidebar.model';
import { SidebarService } from './sidebar.service';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { SidebarStateService } from '../../core/sidebar-state.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-sidebar',
  standalone: false, // Ensure component is not standalone
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit, OnDestroy {
  isExpanded = true; // Sidebar is expanded by default
  sidebarLinks: SidebarLink[] = [];
  openDropdownIndex: number | null = null; // Track which dropdown is open
  private sidebarStateSubscription: Subscription;

  constructor(
    private sidebarService: SidebarService, 
    private router: Router,
    private sidebarStateService: SidebarStateService // Inject service
  ) {
    this.sidebarStateSubscription = this.sidebarStateService.isExpanded$.subscribe(
      isExpanded => {
        this.isExpanded = isExpanded;
        // Close dropdown when sidebar collapses
        if (!isExpanded) {
          this.openDropdownIndex = null;
        }
      }
    );
  }

  ngOnInit(): void {
    this.sidebarLinks = this.sidebarService.getSidebarLinks();
    this.isExpanded = this.sidebarStateService.getState(); // Get initial state

    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.updateActiveLink(event.urlAfterRedirects);
    });
    // Set initial active link based on current route
    this.updateActiveLink(this.router.url);
  }

  updateActiveLink(currentUrl: string): void {
    this.sidebarLinks.forEach(link => {
      if (link.children && link.children.length > 0) {
        // For dropdown links, check children
        link.children.forEach(child => {
          child.isActive = child.path ? currentUrl.includes(child.path) : false;
        });
        link.isActive = link.children.some(child => child.isActive);
      } else {
        link.isActive = link.path ? currentUrl.includes(link.path) : false;
      }
    });
  }

  selectLink(selectedLink: SidebarLink, index: number, event?: Event): void {
    // If link has children, toggle dropdown instead of navigating
    if (selectedLink.children && selectedLink.children.length > 0) {
      if (event) {
        event.preventDefault();
        event.stopPropagation();
      }
      this.toggleDropdown(index);
      return;
    }

    if (event) {
      event.stopPropagation();
    }

    // Handle navigation for regular links and child links
    this.sidebarLinks.forEach(link => {
      link.isActive = false;
      if (link.children) {
        link.children.forEach(child => child.isActive = false);
      }
    });
    selectedLink.isActive = true;
    if (selectedLink.path) {
      this.router.navigate([selectedLink.path]);
      this.openDropdownIndex = null; // Close dropdown after navigation
    }
  }

  selectChildLink(parentIndex: number, childLink: SidebarLink, event?: Event): void {
    if (event) {
      event.stopPropagation();
    }

    // Set active state
    this.sidebarLinks.forEach(link => {
      link.isActive = false;
      if (link.children) {
        link.children.forEach(child => child.isActive = false);
      }
    });
    childLink.isActive = true;
    if (childLink.path) {
      this.router.navigate([childLink.path]);
      this.openDropdownIndex = null; // Close dropdown after navigation
    }
  }

  toggleDropdown(index: number): void {
    this.openDropdownIndex = this.openDropdownIndex === index ? null : index;
  }

  ngOnDestroy(): void {
    if (this.sidebarStateSubscription) {
      this.sidebarStateSubscription.unsubscribe();
    }
  }
}
