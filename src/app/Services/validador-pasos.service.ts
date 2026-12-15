import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { PasoDestino } from '../models/viaje';

interface EstadoPaso {
  completado: boolean;
  data: PasoDestino | null;
}

@Injectable({
  providedIn: 'root',
})
export class ValidadorPasosService {
  private datosPasos = new BehaviorSubject<Record<string, EstadoPaso>>({
    paso1: { completado: false, data: null },
  });

  pasoActualData = this.datosPasos.asObservable();

  actualizarDataPasos(paso: string, completado: boolean, data: PasoDestino | null): void {
    const dataPaso = { ...this.datosPasos.value };
    dataPaso[paso] = { completado, data };
    this.datosPasos.next(dataPaso);
  }

  obtenerCiudad(): string {
    return this.datosPasos.value['paso1']?.data?.ciudad.nombre ?? '';
  }

  obtenerDatos(): Record<string, EstadoPaso> {
    return this.datosPasos.value;
  }
}
