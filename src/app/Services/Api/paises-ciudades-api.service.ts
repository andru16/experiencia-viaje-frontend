import { Injectable } from '@angular/core';
import axios from 'axios';
import { Ciudad, Pais } from '../../models/viaje';
import { apiBase, isDemoMode } from './api-config';
import { DemoBackendService } from './demo-backend.service';

@Injectable({
  providedIn: 'root',
})
export class PaisesCiudadesApiService {
  constructor(private demo: DemoBackendService) {}

  obtenerPaises(busqueda = ''): Promise<Pais[]> {
    if (isDemoMode()) {
      return Promise.resolve(this.demo.obtenerPaises(busqueda));
    }

    const url = busqueda
      ? `${apiBase()}/paises/obtener?busqueda=${encodeURIComponent(busqueda)}`
      : `${apiBase()}/paises/obtener`;

    return axios.get<Pais[]>(url).then((respuesta) => respuesta.data);
  }

  obtenerCiudades(idPais: number, busqueda = ''): Promise<Ciudad[]> {
    if (isDemoMode()) {
      return Promise.resolve(this.demo.obtenerCiudades(idPais, busqueda));
    }

    const url = busqueda
      ? `${apiBase()}/ciudades/obtener/${idPais}?busqueda=${encodeURIComponent(busqueda)}`
      : `${apiBase()}/ciudades/obtener/${idPais}`;

    return axios.get<Ciudad[]>(url).then((respuesta) => respuesta.data);
  }
}
