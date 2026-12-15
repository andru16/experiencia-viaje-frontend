import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { HistorialBusquedaService } from '../Services/Api/historial-busqueda.service';
import { PasoService } from '../Services/paso.service';
import { PresupuestoService } from '../Services/presupuesto.service';
import { ValidadorPasosService } from '../Services/validador-pasos.service';

@Component({
  selector: 'botones-navegacion',
  standalone: true,
  imports: [],
  template: `
    <div class="nav-pasos">
      @if (paso === 1 && !destinoListo) {
        <p class="hint">Selecciona un país y una ciudad para continuar.</p>
      }
      <div class="nav-acciones" [class.is-single]="paso === 1">
        @if (paso === 1) {
          <button type="button" class="btn-siguiente" [disabled]="!destinoListo" (click)="siguientePaso()">Siguiente</button>
        }
        @if (paso === 2) {
          <button type="button" class="btn-atras" (click)="anteriorPaso()">Atrás</button>
          <button type="button" class="btn-siguiente" (click)="siguientePaso()">Siguiente</button>
        }
        @if (paso === 3) {
          <button type="button" class="btn-atras" (click)="anteriorPaso()">Atrás</button>
          <button type="button" class="btn-siguiente" (click)="siguientePaso()">Volver al inicio</button>
        }
      </div>
    </div>
  `,
})
export class BotonesNavegacionComponent implements OnInit {
  paso = 1;
  destinoListo = false;
  private destroyRef = inject(DestroyRef);

  constructor(
    private router: Router,
    private pasoService: PasoService,
    private validadorPasos: ValidadorPasosService,
    private presupuestoService: PresupuestoService,
    private historialBusquedaService: HistorialBusquedaService,
  ) {}

  ngOnInit(): void {
    this.pasoService.pasoActual.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((paso) => {
      this.paso = paso;
    });
    this.validadorPasos.pasoActualData.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((datos) => {
      this.destinoListo = !!datos['paso1']?.completado;
    });
  }

  siguientePaso(): void {
    if (this.paso === 1) {
      if (!this.destinoListo) {
        return;
      }
      void this.router.navigate(['/paises-ciudades/presupuesto']);
      return;
    }

    if (this.paso === 2) {
      const destino = this.validadorPasos.obtenerDatos()['paso1']?.data;
      if (destino) {
        void this.historialBusquedaService.registrarDato(
          destino.pais.id,
          destino.ciudad.id,
          this.presupuestoService.getPresupuesto(),
        );
      }
      void this.router.navigate(['/paises-ciudades/resumen-viaje']);
      return;
    }

    void this.router.navigate(['/paises-ciudades/inicio']);
  }

  anteriorPaso(): void {
    if (this.paso === 3) {
      void this.router.navigate(['/paises-ciudades/presupuesto']);
      return;
    }
    void this.router.navigate(['/paises-ciudades/inicio']);
  }
}
