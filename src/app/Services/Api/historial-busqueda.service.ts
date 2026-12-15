import { Injectable } from '@angular/core';
import axios from 'axios';
import { HistorialBusqueda } from '../../models/viaje';
import { apiBase, isDemoMode } from './api-config';
import { DemoBackendService } from './demo-backend.service';

@Injectable({
  providedIn: 'root',
})
export class HistorialBusquedaService {
  constructor(private demo: DemoBackendService) {}

  registrarDato(idPais: number, idCiudad: number, presupuesto: string): Promise<unknown> {
    if (isDemoMode()) {
      return Promise.resolve(this.demo.registrarBusqueda(idPais, idCiudad, presupuesto));
    }

    return axios.post(`${apiBase()}/historial-busqueda/registrar-busqueda`, {
      id_pais: idPais,
      id_ciudad: idCiudad,
      presupuesto,
    }).then((respuesta) => respuesta.data);
  }

  consultarDatos(): Promise<HistorialBusqueda[] | undefined> {
    if (isDemoMode()) {
      return Promise.resolve(this.demo.listarHistorial());
    }

    return axios.get<HistorialBusqueda[]>(`${apiBase()}/historial-busqueda/listar-historial`)
      .then((respuesta) => respuesta.data)
      .catch((error) => {
        console.error('No se pudo consultar el historial', error);
        return undefined;
      });
  }
}
