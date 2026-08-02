import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {

  private readonly http = inject(HttpClient);

  getProfile(): Observable<any> {
    return this.http.get(
      'http://localhost:8081/api/secure/profile'
    );
  }

}
