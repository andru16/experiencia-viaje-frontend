import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { ClimaComponent } from '../clima/clima.component';
import { CambioMonedaService } from '../Services/Api/cambio-moneda.service';
import { PresupuestoService } from '../Services/presupuesto.service';
import { ValidadorPasosService } from '../Services/validador-pasos.service';
import { formatearMontoLocal, formatearTasa, parsePresupuestoCop } from '../utils/formato';

@Component({
  selector: 'app-resumen-viaje',
  standalone: true,
  imports: [ClimaComponent, RouterLink],
  templateUrl: './resumen-viaje.component.html',
})
export class ResumenViajeComponent implements OnInit {
  listo = false;
  pais = '';
  ciudad = '';
  codigoMoneda = '';
  datosTasaDeCambio: number | null = null;
  informacionMoneda = '';
  presupuestoEnPesos = '';
  presupuestoConvertido = '—';
  cargandoCambio = false;
  errorCambio = '';

  private codigosCiudadMap: Record<string, string> = {
    Dinamarca: 'DKK',
    Inglaterra: 'GBP',
    India: 'INR',
    Japón: 'JPY',
  };

  constructor(
    private informacion: ValidadorPasosService,
    private presupuestoService: PresupuestoService,
    private cambioMonedaService: CambioMonedaService,
  ) {}

  ngOnInit(): void {
    const destino = this.informacion.obtenerDatos()['paso1']?.data;
    if (!destino) {
      return;
    }

    this.listo = true;
    this.pais = destino.pais.nombre;
    this.ciudad = destino.ciudad.nombre;
    this.codigoMoneda = this.codigosCiudadMap[this.pais] ?? '';
    this.presupuestoEnPesos = this.presupuestoService.getPresupuesto();
    void this.cargarCambio();
  }

  get tasaFormateada(): string {
    return this.datosTasaDeCambio == null ? '—' : formatearTasa(this.datosTasaDeCambio);
  }

  private async cargarCambio(): Promise<void> {
    if (!this.codigoMoneda) {
      this.errorCambio = 'No hay una moneda asociada a este país.';
      return;
    }

    this.cargandoCambio = true;
    try {
      const respuesta = await firstValueFrom(this.cambioMonedaService.obtenerTasaDeCambio('COP'));
      const tasa = respuesta.conversion_rates[this.codigoMoneda];
      if (tasa == null) {
        this.errorCambio = 'No hay tasa de cambio para este destino.';
        return;
      }

      this.datosTasaDeCambio = tasa;
      this.informacionMoneda = await firstValueFrom(
        this.cambioMonedaService.obtenerInformacionMoneda(this.codigoMoneda),
      );
      this.convertirPresupuesto();
    } catch {
      this.errorCambio = 'No se pudo consultar la tasa de cambio.';
    } finally {
      this.cargandoCambio = false;
    }
  }

  private convertirPresupuesto(): void {
    if (this.datosTasaDeCambio == null) {
      this.presupuestoConvertido = '—';
      return;
    }
    const presupuesto = parsePresupuestoCop(this.presupuestoEnPesos);
    this.presupuestoConvertido = formatearMontoLocal(presupuesto * this.datosTasaDeCambio);
  }
}
