import { DecimalPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ClimaActual } from '../models/viaje';
import { ClimaService } from '../Services/Api/clima.service';
import { ValidadorPasosService } from '../Services/validador-pasos.service';

@Component({
  selector: 'app-clima',
  standalone: true,
  imports: [DecimalPipe],
  template: `
    @if (sinDestino) {
      <p class="status">Selecciona una ciudad para ver el clima.</p>
    } @else if (errorClima) {
      <p class="status is-error">No se pudo consultar el clima de esta ciudad.</p>
    } @else if (!datos) {
      <p class="status">Consultando el clima…</p>
    } @else {
      <p class="kicker">Clima ahora</p>
      <p class="temp">{{ datos.main.temp | number:'1.0-1' }}°</p>
      <p class="lugar">{{ ciudad }}, {{ pais }}</p>
      <ul class="meteo">
        <li><span>Estado</span><strong class="estado">{{ datos.weather[0].description }}</strong></li>
        <li><span>Humedad</span><strong>{{ datos.main.humidity }} %</strong></li>
        <li><span>Viento</span><strong>{{ datos.wind.speed }} m/s</strong></li>
        <li><span>Visibilidad</span><strong>{{ visibilidad }}</strong></li>
      </ul>
    }
  `,
})
export class ClimaComponent implements OnInit {
  datos: ClimaActual | null = null;
  pais = '';
  ciudad = '';
  sinDestino = false;
  errorClima = false;

  get visibilidad(): string {
    const metros = this.datos?.visibility ?? 0;
    if (metros >= 1000) {
      const kilometros = metros / 1000;
      const texto = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 1 }).format(kilometros);
      return `${texto} km`;
    }
    return `${metros} m`;
  }

  constructor(
    private climaService: ClimaService,
    private informacion: ValidadorPasosService,
  ) {}

  ngOnInit(): void {
    const destino = this.informacion.obtenerDatos()['paso1']?.data;
    if (!destino) {
      this.sinDestino = true;
      return;
    }

    this.pais = destino.pais.nombre;
    this.ciudad = destino.ciudad.nombre;

    this.climaService.getWeather(this.ciudad).subscribe({
      next: (data) => {
        this.datos = data;
      },
      error: () => {
        this.errorClima = true;
      },
    });
  }
}
