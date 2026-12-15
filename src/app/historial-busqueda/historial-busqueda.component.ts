import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HistorialBusqueda } from '../models/viaje';
import { HistorialBusquedaService } from '../Services/Api/historial-busqueda.service';
import { formatearFecha } from '../utils/formato';

@Component({
  selector: 'app-historial-busqueda',
  standalone: true,
  imports: [],
  template: `
    <div class="panel-head">
      <div>
        <h2>Historial de búsquedas</h2>
        <p>Las cinco consultas más recientes.</p>
      </div>
      <button type="button" class="btn-atras" (click)="volverInicio()">Volver</button>
    </div>

    @if (cargando) {
      <p class="status">Cargando historial…</p>
    } @else if (error) {
      <p class="status is-error">{{ error }}</p>
    } @else if (historialBusquedas.length === 0) {
      <div class="vacio">
        <p>Todavía no hay búsquedas guardadas.</p>
      </div>
    } @else {
      <div class="historial" role="table" aria-label="Historial de búsquedas">
        <div class="historial-row historial-head" role="row">
          <span role="columnheader">País</span>
          <span role="columnheader">Ciudad</span>
          <span role="columnheader">Presupuesto</span>
          <span role="columnheader">Fecha</span>
        </div>
        @for (busqueda of historialBusquedas; track busqueda.id) {
          <div class="historial-row" role="row">
            <span role="cell" data-label="País">{{ busqueda.pais }}</span>
            <span role="cell" data-label="Ciudad">{{ busqueda.ciudad }}</span>
            <span role="cell" data-label="Presupuesto">{{ busqueda.presupuesto }} COP</span>
            <span role="cell" data-label="Fecha">{{ formatearFecha(busqueda.fecha) }}</span>
          </div>
        }
      </div>
    }
  `,
})
export class HistorialBusquedaComponent implements OnInit {
  historialBusquedas: HistorialBusqueda[] = [];
  cargando = true;
  error = '';
  formatearFecha = formatearFecha;

  constructor(
    private historialBusquedaService: HistorialBusquedaService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.historialBusquedaService.consultarDatos()
      .then((datos) => {
        this.cargando = false;
        if (!datos) {
          this.error = 'No se pudo cargar el historial.';
          return;
        }
        this.historialBusquedas = datos;
      })
      .catch(() => {
        this.cargando = false;
        this.error = 'No se pudo cargar el historial.';
      });
  }

  volverInicio(): void {
    void this.router.navigate(['/paises-ciudades/inicio']);
  }
}
