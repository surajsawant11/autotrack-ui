import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth-service';
import { NotificationService } from '../../../core/services/notification';
import { Route, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule,RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login implements OnInit, OnDestroy {
password: any;
email: any;

  constructor(
    private authService: AuthService,
    private notificationService: NotificationService,
    private router: Router
  ) {}

  user = {
    email: 'admin@gmail.com',
    password: 'admin@123'
  };

  speed = signal(0);
  rpm = signal(850);
  activeVehicles = signal(24);
  animationId = 0;

  vehicles = [
    { name: 'JCB', type: 'Earthmoving', icon: '🚜' },
    { name: 'Dumper', type: 'Heavy transport', icon: '🚛' },
    { name: 'Excavator', type: 'Construction', icon: '🏗️' },
    { name: 'Loader', type: 'Material handling', icon: '🚧' },
    { name: 'Truck', type: 'Commercial', icon: '🚚' },
    { name: 'Car', type: 'Passenger', icon: '🚘' }
  ];

  private startTime = 0;
  private lastUpdate = 0;

  ngOnInit(): void {
    this.startTime = performance.now();

    const animate = (now: number) => {
      if (now - this.lastUpdate >= 100) {
        const elapsed = (now - this.startTime) / 1000;
        const currentSpeed = 70 + 45 * Math.sin(elapsed * 0.45);

        this.speed.set(Math.round(currentSpeed));
        this.rpm.set(
          Math.round(850 + currentSpeed * 35 + 100 * Math.sin(elapsed * 2))
        );

        this.lastUpdate = now;
      }

      this.animationId = requestAnimationFrame(animate);
    };

    this.animationId = requestAnimationFrame(animate);
  }

  needleAngle(): number {
    return -135 + (this.speed() / 240) * 270;
  }

  rpmPercentage(): number {
    return Math.min(100, (this.rpm() / 7000) * 100);
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animationId);
  }

  onSubmit(): void {
    this.authService.login(this.user).subscribe({
      next: (data) => {
        sessionStorage.setItem('token', data?.token);
        sessionStorage.setItem('email', data?.email);
        sessionStorage.setItem('name', data?.name);
        sessionStorage.setItem('role', data?.role);
        this.authService.startTokenTimer();

        this.notificationService.showSuccess('Login successful');
        const role = data.role.toUpperCase();

        if (role === 'ADMIN') {
        this.router.navigate(['/admin/dashboard']);
      } 
      else if (role === 'CUSTOMER') {
        this.router.navigate(['/customer/dashboard']);
      } 
      else {
        this.notificationService.showError('Invalid user role');
        sessionStorage.clear();
        this.router.navigate(['/login']);
      }

      },
      error: (err) => {
        console.error(err);
        this.notificationService.showError(
          err?.error?.message || err?.message || 'Login failed'
        );
      }
    });
  }
}