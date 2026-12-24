import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private messageSubject = new BehaviorSubject<string>('');
  private typeSubject = new BehaviorSubject<string>('error');

  private timeout: any;

  message$ = this.messageSubject.asObservable();
  type$ = this.typeSubject.asObservable();

  showError(message: string) {
    this.show(message, 'error');
  }

  showSuccess(message: string) {
    this.show(message, 'success');
  }

  private show(message: string, type: string) {

    // Clear previous timeout
    clearTimeout(this.timeout);

    this.typeSubject.next(type);
    this.messageSubject.next(message);

    // Automatically hide after 4 seconds
    this.timeout = setTimeout(() => {
      this.clear();
    }, 4000);
  }

  clear() {
    clearTimeout(this.timeout);
    this.messageSubject.next('');
  }
}