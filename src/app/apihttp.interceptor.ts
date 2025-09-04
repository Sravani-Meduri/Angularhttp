import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpHeaders,
  HttpParams
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class ApihttpInterceptor implements HttpInterceptor {

  constructor() {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    var updateHeader =  new HttpHeaders({
      'Authorization' : 'isjfiwjdijidjiwjd'
    })

    var logocompany =  new HttpParams().set("Role", "Admin")
    var clonerequest  = request.clone({headers:updateHeader, params:logocompany})
    return next.handle(clonerequest);
  }
}
