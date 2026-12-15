import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import AutoNumeric from 'autonumeric';
import { PresupuestoService } from '../Services/presupuesto.service';
import { parsePresupuestoCop } from '../utils/formato';

@Component({
  selector: 'app-presupuesto',
  standalone: true,
  imports: [],
  template: `
    <div class="field field-presupuesto">
      <label for="presupuesto">Presupuesto (COP)</label>
      <input
        id="presupuesto"
        type="text"
        inputmode="decimal"
        autocomplete="off"
        #presupuesto
        (input)="onInput()"
        (blur)="onInput()">
      <p class="ayuda">El resumen convierte este valor a la moneda del país elegido.</p>
    </div>
  `,
})
export class PresupuestoComponent implements AfterViewInit {
  @ViewChild('presupuesto') presupuesto!: ElementRef<HTMLInputElement>;
  private autoNumeric?: AutoNumeric;

  constructor(private presupuestoService: PresupuestoService) {}

  ngAfterViewInit(): void {
    this.autoNumeric = new AutoNumeric(this.presupuesto.nativeElement, {
      decimalCharacter: ',',
      digitGroupSeparator: '.',
      modifyValueOnWheel: false,
      emptyInputBehavior: 'zero',
      decimalPlaces: 2,
      allowDecimalPadding: true,
    });

    const guardado = this.presupuestoService.getPresupuesto();
    if (guardado) {
      this.autoNumeric.set(parsePresupuestoCop(guardado));
    }

    this.publicar();
  }

  onInput(): void {
    this.publicar();
  }

  private publicar(): void {
    const numero = this.autoNumeric?.getNumber() ?? 0;
    const texto = new Intl.NumberFormat('es-CO', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(numero ?? 0);
    this.presupuestoService.setPresupuesto(texto);
  }
}
