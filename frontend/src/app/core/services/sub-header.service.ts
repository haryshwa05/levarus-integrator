import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SubHeaderService {
  private pageTitleSource = new BehaviorSubject<string>('');
  currentPageTitle = this.pageTitleSource.asObservable();

  constructor() { }

  updatePageTitle(title: string) {
    this.pageTitleSource.next(title);
  }
} 