import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environments';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  
  constructor( private http : HttpClient,private router: Router){}
  // readonly API_URL ='http://localhost:8080/api/'
  private API_URL = environment.apiUrl + '/auth/';

  login(loginData : any):Observable<any>{
    return this.http.post(this.API_URL+'login',loginData);
  }

  private logoutTimer: ReturnType<typeof setTimeout> | null = null;

getToken(): string | null {
  return sessionStorage.getItem('token');
}

isTokenValid(): boolean {
  const token = this.getToken();

  if (!token) {
    return false;
  }

  try {
    const payload = JSON.parse(
      atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))
    );

    if (!payload.exp) {
      return false;
    }

    return payload.exp * 1000 > Date.now();

  } catch {
    return false;
  }
}

startTokenTimer(): void {
  this.clearTokenTimer();

  if (!this.isTokenValid()) {
    this.logout();
    return;
  }

  const token = this.getToken()!;

  const payload = JSON.parse(
    atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))
  );

  const expirationTime = payload.exp * 1000;
  const remainingTime = expirationTime - Date.now();

  this.logoutTimer = setTimeout(() => {
    this.logout();
  }, remainingTime);
}

clearTokenTimer(): void {
  if (this.logoutTimer) {
    clearTimeout(this.logoutTimer);
    this.logoutTimer = null;
  }
}

logout(): void {
  this.clearTokenTimer();
  sessionStorage.clear();
  this.router.navigate(['/login']);
}

initializeSession(): void {
  if (this.getToken()) {
    if (this.isTokenValid()) {
      this.startTokenTimer();
    } else {
      this.logout();
    }
  }
}


}
