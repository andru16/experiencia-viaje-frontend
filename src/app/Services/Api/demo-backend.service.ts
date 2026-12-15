import { Injectable } from '@angular/core';
import { HistorialBusqueda, Pais, Ciudad, TasaDeCambio, ClimaActual } from '../../models/viaje';
import { fechaIsoLocal, formatearPresupuestoHistorial } from '../../utils/formato';
import {
  CIUDADES,
  HISTORIAL_INICIAL,
  PAISES,
  climaDe,
  filtrarCiudades,
  filtrarPaises,
  informacionMoneda,
  tasaDeCambio,
} from './demo-data';

const CLAVE_HISTORIAL = 'experiencia-viaje.historial';

@Injectable({
  providedIn: 'root',
})
export class DemoBackendService {
  private historial: HistorialBusqueda[];

  constructor() {
    this.historial = this.cargarHistorial();
  }

  obtenerPaises(busqueda = ''): Pais[] {
    return filtrarPaises(busqueda);
  }

  obtenerCiudades(idPais: number, busqueda = ''): Ciudad[] {
    return filtrarCiudades(idPais, busqueda);
  }

  obtenerTasaDeCambio(baseCurrency: string): TasaDeCambio {
    return tasaDeCambio(baseCurrency);
  }

  obtenerInformacionMoneda(code: string): string {
    return informacionMoneda(code);
  }

  clima(ciudad: string): ClimaActual {
    return climaDe(ciudad);
  }

  listarHistorial(): HistorialBusqueda[] {
    return this.historial.map((item) => ({ ...item }));
  }

  registrarBusqueda(idPais: number, idCiudad: number, presupuesto: string): string {
    const entrada: HistorialBusqueda = {
      id: Date.now(),
      pais: PAISES.find((pais) => pais.id === Number(idPais))?.nombre ?? '',
      ciudad: CIUDADES.find((ciudad) => ciudad.id === Number(idCiudad))?.nombre ?? '',
      presupuesto: formatearPresupuestoHistorial(presupuesto),
      fecha: fechaIsoLocal(),
    };

    this.historial = [entrada, ...this.historial].slice(0, 5);
    this.guardarHistorial();
    return 'Se ha agregado la busqueda';
  }

  private cargarHistorial(): HistorialBusqueda[] {
    try {
      const guardado = sessionStorage.getItem(CLAVE_HISTORIAL);
      if (!guardado) {
        return HISTORIAL_INICIAL.map((item) => ({ ...item }));
      }
      const datos = JSON.parse(guardado) as HistorialBusqueda[];
      if (!Array.isArray(datos)) {
        return HISTORIAL_INICIAL.map((item) => ({ ...item }));
      }
      return datos;
    } catch {
      return HISTORIAL_INICIAL.map((item) => ({ ...item }));
    }
  }

  private guardarHistorial(): void {
    try {
      sessionStorage.setItem(CLAVE_HISTORIAL, JSON.stringify(this.historial));
    } catch {
      // La demo sigue en memoria si el navegador bloquea sessionStorage.
    }
  }
}
