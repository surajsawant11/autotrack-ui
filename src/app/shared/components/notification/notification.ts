import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { NotificationService } from '../../../core/services/notification';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  template: `
  @if (message) {
  <div
    class="notification"
    [class.error]="type === 'error'"
    [class.success]="type === 'success'">

    <span>{{ message }}</span>

    <button type="button" (click)="close()">×</button>

  </div>
}
  `,
  styles: [`
    .notification {
      position: fixed;
      top: 20px;
      right: 20px;
      min-width: 280px;
      max-width: 400px;
      padding: 15px 20px;
      border-radius: 8px;
      color: white;
      display: flex;
      justify-content: space-between;
      align-items: center;
      z-index: 9999;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    }

    .error {
      background-color: #dc3545;
    }

    .success {
      background-color: #198754;
    }

    button {
      background: none;
      border: none;
      color: white;
      font-size: 22px;
      cursor: pointer;
      margin-left: 15px;
    }
  `]
})
export class NotificationComponent implements OnInit, OnDestroy {

  message = '';
  type = 'error';

  private subscription = new Subscription();

  constructor(private notificationService: NotificationService) {}

  ngOnInit(): void {

    this.subscription.add(
      this.notificationService.message$.subscribe(message => {
        this.message = message;
      })
    );

    this.subscription.add(
      this.notificationService.type$.subscribe(type => {
        this.type = type;
      })
    );

  }

  close(): void {
    this.notificationService.clear();
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}