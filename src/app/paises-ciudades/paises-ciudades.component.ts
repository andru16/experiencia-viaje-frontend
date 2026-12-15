import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { Ciudad, Pais } from '../models/viaje';
import { PaisesCiudadesApiService } from '../Services/Api/paises-ciudades-api.service';
import { ValidadorPasosService } from '../Services/validador-pasos.service';

@Component({
  selector: 'app-paises-ciudades',
  standalone: true,
  imports: [NgSelectModule, FormsModule],
  templateUrl: './paises-ciudades.component.html',
})
export class PaisesCiudadesComponent implements OnInit {
  paises: Pais[] = [];
  paisSeleccionado: number | null = null;
  ciudades: Ciudad[] = [];
  ciudadSeleccionada: number | null = null;
  cargando = true;
  error = '';

  constructor(
    private api: PaisesCiudadesApiService,
    private validadorPasos: ValidadorPasosService,
  ) {}

  ngOnInit(): void {
    const guardado = this.validadorPasos.obtenerDatos()['paso1']?.data;

    this.api.obtenerPaises()
      .then((paises) => {
        this.paises = paises;
        this.cargando = false;
        if (!guardado) {
          return;
        }
        this.paisSeleccionado = guardado.pais.id;
        return this.api.obtenerCiudades(guardado.pais.id).then((ciudades) => {
          this.ciudades = ciudades;
          this.ciudadSeleccionada = guardado.ciudad.id;
        });
      })
      .catch(() => {
        this.cargando = false;
        this.error = 'No se pudieron cargar los países. Revisa la conexión con el backend.';
      });
  }

  alCambiarPais(item: Pais | null | undefined): void {
    this.paisSeleccionado = item?.id ?? null;
    this.ciudadSeleccionada = null;
    this.ciudades = [];
    this.error = '';
    this.actualizarDatosPaso();

    if (this.paisSeleccionado == null) {
      return;
    }

    this.api.obtenerCiudades(this.paisSeleccionado)
      .then((ciudades) => {
        this.ciudades = ciudades;
      })
      .catch(() => {
        this.error = 'No se pudieron cargar las ciudades.';
      });
  }

  alCambiarCiudad(item: Ciudad | null | undefined): void {
    this.ciudadSeleccionada = item?.id ?? null;
    this.actualizarDatosPaso();
  }

  private actualizarDatosPaso(): void {
    const pais = this.paises.find((item) => item.id === this.paisSeleccionado) ?? null;
    const ciudad = this.ciudades.find((item) => item.id === this.ciudadSeleccionada) ?? null;
    this.validadorPasos.actualizarDataPasos(
      'paso1',
      !!(pais && ciudad),
      pais && ciudad ? { pais, ciudad } : null,
    );
  }
}
