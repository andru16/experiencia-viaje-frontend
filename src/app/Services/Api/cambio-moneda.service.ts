import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { TasaDeCambio } from '../../models/viaje';
import { apiBase, isDemoMode } from './api-config';
import { DemoBackendService } from './demo-backend.service';

@Injectable({
  providedIn: 'root',
})
export class CambioMonedaService {
  constructor(
    private http: HttpClient,
    private demo: DemoBackendService,
  ) {}

  obtenerTasaDeCambio(baseCurrency: string): Observable<TasaDeCambio> {
    if (isDemoMode()) {
      return of(this.demo.obtenerTasaDeCambio(baseCurrency));
    }
    return this.http.get<TasaDeCambio>(`${apiBase()}/tasa-de-cambio/${baseCurrency}`);
  }

  obtenerInformacionMoneda(code: string): Observable<string> {
    if (isDemoMode()) {
      return of(this.demo.obtenerInformacionMoneda(code));
    }
    return this.http.get<string>(`${apiBase()}/informacion-moneda/${code}`);
  }
}
