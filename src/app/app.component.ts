import { Component } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { BotonesNavegacionComponent } from './botones-navegacion/botones-navegacion.component';
import { isDemoMode } from './Services/Api/api-config';
import { PasoService } from './Services/paso.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, BotonesNavegacionComponent],
  templateUrl: './app.component.html',
})
export class AppComponent {
  pasoActual = 1;
  enHistorial = false;
  demoMode = isDemoMode();

  constructor(
    private pasosService: PasoService,
    private router: Router,
  ) {
    this.pasosService.pasoActual.pipe(takeUntilDestroyed()).subscribe((paso) => {
      this.pasoActual = paso;
    });

    this.aplicarRuta(this.router.url);
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      takeUntilDestroyed(),
    ).subscribe((event) => this.aplicarRuta(event.urlAfterRedirects));
  }

  get titulo(): string {
    switch (this.pasoActual) {
      case 2:
        return 'Presupuesto';
      case 3:
        return 'Resumen del viaje';
      default:
        return 'Destino';
    }
  }

  get subtitulo(): string {
    switch (this.pasoActual) {
      case 2:
        return 'Indica cuánto quieres gastar, en pesos colombianos.';
      case 3:
        return 'Clima del destino y el presupuesto en la moneda local.';
      default:
        return 'Elige el país y la ciudad que quieres visitar.';
    }
  }

  historialBusqueda(): void {
    void this.router.navigate(['/paises-ciudades/historial-busquedas']);
  }

  private aplicarRuta(url: string): void {
    this.enHistorial = url.includes('historial-busquedas');
    if (url.includes('resumen-viaje')) {
      this.pasosService.establecerPaso(3);
    } else if (url.includes('presupuesto')) {
      this.pasosService.establecerPaso(2);
    } else if (url.includes('inicio') || url === '/' || url === '') {
      this.pasosService.establecerPaso(1);
    }
  }
}
