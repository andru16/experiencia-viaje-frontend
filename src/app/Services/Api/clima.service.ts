import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ClimaActual } from '../../models/viaje';
import { isDemoMode } from './api-config';
import { DemoBackendService } from './demo-backend.service';

@Injectable({
  providedIn: 'root',
})
export class ClimaService {
  private API_KEY = '0e8e69e0b1e2f98d010e96e7b0014a50';
  private API_URL = 'https://api.openweathermap.org/data/2.5/weather?q=';

  constructor(
    private http: HttpClient,
    private demo: DemoBackendService,
  ) {}

  getWeather(city: string): Observable<ClimaActual> {
    if (isDemoMode()) {
      return of(this.demo.clima(city));
    }

    const consulta = encodeURIComponent(city);
    return this.http.get<ClimaActual>(`${this.API_URL}${consulta}&units=metric&lang=es&appid=${this.API_KEY}`);
  }
}
