export interface Pais {
  id: number;
  nombre: string;
}

export interface Ciudad {
  id: number;
  nombre: string;
}

export interface PasoDestino {
  pais: Pais;
  ciudad: Ciudad;
}

export interface HistorialBusqueda {
  id: number;
  pais: string;
  ciudad: string;
  presupuesto: string;
  fecha: string;
}

export interface TasaDeCambio {
  result: string;
  base_code: string;
  conversion_rates: Record<string, number>;
}

export interface ClimaActual {
  main: { temp: number; humidity: number };
  wind: { speed: number };
  visibility: number;
  weather: { description: string }[];
}
