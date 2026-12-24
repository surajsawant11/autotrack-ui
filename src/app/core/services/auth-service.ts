import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environments';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  
  constructor( private http : HttpClient){}
  // readonly API_URL ='http://localhost:8080/api/'
  private API_URL = environment.apiUrl + '/auth/';

  login(loginData : any):Observable<any>{
    return this.http.post(this.API_URL+'login',loginData);
  }


}
