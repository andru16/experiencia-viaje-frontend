import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PasoService {
  private pasoSource = new BehaviorSubject(1);
  pasoActual = this.pasoSource.asObservable();

  constructor() {}

  establecerPaso(paso: number): void {
    const normalizado = Math.min(3, Math.max(1, paso));
    if (this.pasoSource.value !== normalizado) {
      this.pasoSource.next(normalizado);
    }
  }

  getPasoActual(): number {
    return this.pasoSource.value;
  }
}
