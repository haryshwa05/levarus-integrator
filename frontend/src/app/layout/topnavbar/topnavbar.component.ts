import { Component, OnInit, OnDestroy, HostListener, ViewChild, ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { NavLink } from './topnavbar.model';
import { TopnavbarService } from './topnavbar.service';
import { SidebarStateService } from '../../core/sidebar-state.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-topnavbar',
  standalone: false,
  templateUrl: './topnavbar.component.html',
  styleUrls: ['./topnavbar.component.scss']
})
export class TopnavbarComponent implements OnInit, OnDestroy {
  navLinks: NavLink[] = [];
  isSidebarExpanded = true;
  isDropdownOpen: boolean = false;
  private sidebarStateSubscription: Subscription;

  @ViewChild('profileMenuContainer') profileMenuContainer!: ElementRef;

  constructor(
    private topnavbarService: TopnavbarService,
    private sidebarStateService: SidebarStateService,
    private router: Router
  ) {
    this.sidebarStateSubscription = this.sidebarStateService.isExpanded$.subscribe(
      isExpanded => this.isSidebarExpanded = isExpanded
    );
  }

  ngOnInit(): void {
    this.navLinks = this.topnavbarService.getNavLinks();
    this.isSidebarExpanded = this.sidebarStateService.getState();
  }

  toggleSidebar(): void {
    this.sidebarStateService.toggleSidebar();
  }

  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
    this.isDropdownOpen = false;
  }

  logout() {
    console.log('Logout clicked');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('userId');
    this.router.navigate(['/login']);
    this.isDropdownOpen = false;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (this.isDropdownOpen && this.profileMenuContainer && !this.profileMenuContainer.nativeElement.contains(event.target as Node)) {
      this.isDropdownOpen = false;
    }
  }

  ngOnDestroy(): void {
    if (this.sidebarStateSubscription) {
      this.sidebarStateSubscription.unsubscribe();
    }
  }
}
