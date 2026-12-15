import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';

import { CambioMonedaService } from './cambio-moneda.service';

describe('CambioMonedaService', () => {
  let service: CambioMonedaService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient()],
    });
    service = TestBed.inject(CambioMonedaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
