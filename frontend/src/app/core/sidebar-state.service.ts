import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SidebarStateService {
  private isExpanded = new BehaviorSubject<boolean>(false); // Default to closed (false)
  isExpanded$ = this.isExpanded.asObservable();

  constructor() { }

  toggleSidebar(): void {
    this.isExpanded.next(!this.isExpanded.value);
  }

  getState(): boolean {
    return this.isExpanded.value;
  }
} 