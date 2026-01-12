import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { SnackbarMessage } from './snackbar.model';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {
  private messageSubject = new BehaviorSubject<SnackbarMessage | null>(null);
  message$: Observable<SnackbarMessage | null> = this.messageSubject.asObservable();

  constructor() { }

  show(text: string, type: SnackbarMessage['type'] = 'notice'): void {
    this.messageSubject.next({ text, type });
  }

  // This method might be called by AppComponent if the snackbar's own close mechanism needs to notify the service
  hide(): void {
    this.messageSubject.next(null);
  }

  getCurrentMessage(): SnackbarMessage | null {
    return this.messageSubject.getValue();
  }
} 