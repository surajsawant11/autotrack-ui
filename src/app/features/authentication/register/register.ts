
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface RegisterData {
  fullName: string;
  email: string;
  phone: string;
  role: string;
  password: string;
  confirmPassword: string;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class RegisterComponent {

  showPassword = false;
  showConfirmPassword = false;
  isLoading = false;
  acceptedTerms = false;

  registerData: RegisterData = {
    fullName: '',
    email: '',
    phone: '',
    role: '',
    password: '',
    confirmPassword: ''
  };

  onSubmit(): void {
    if (
      !this.registerData.fullName ||
      !this.registerData.email ||
      !this.registerData.phone ||
      !this.registerData.role ||
      !this.registerData.password ||
      !this.registerData.confirmPassword
    ) {
      return;
    }

    if (this.registerData.password.length < 8) {
      alert('Password must contain at least 8 characters.');
      return;
    }

    if (
      this.registerData.password !==
      this.registerData.confirmPassword
    ) {
      alert('Passwords do not match.');
      return;
    }

    if (!this.acceptedTerms) {
      alert('Please accept the Terms & Conditions.');
      return;
    }

    // Connect your AuthService registration API here.
    // Do not store the password in sessionStorage.

    console.log('Registration form validated:', {
      fullName: this.registerData.fullName,
      email: this.registerData.email,
      phone: this.registerData.phone,
      role: this.registerData.role
    });
  }
}
