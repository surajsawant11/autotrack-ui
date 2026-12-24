import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse,
} from '@angular/common/http';

import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';


@Injectable()
export class ErrorInterceptor implements HttpInterceptor
{
  intercept(request : HttpRequest<any>, next :HttpHandler):Observable<any>{
    return next.handle(request).pipe(

      catchError((error:HttpErrorResponse)=>{
        let message = '';
        if(error.status == 0){
          message = 'Unable to connect server';
        }else{
          message = error.error?.message || 'Something went wrong';
        }
        return throwError(()=>({...error, message}))
      })

    )
  }

}
