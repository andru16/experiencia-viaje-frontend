import { Ciudad, ClimaActual, HistorialBusqueda, Pais, TasaDeCambio } from '../../models/viaje';

interface CiudadGuardada extends Ciudad {
  id_pais: number;
}

export const PAISES: Pais[] = [
  { id: 1, nombre: 'Inglaterra' },
  { id: 2, nombre: 'Japón' },
  { id: 3, nombre: 'India' },
  { id: 4, nombre: 'Dinamarca' },
];

const NOMBRES_POR_PAIS: Record<number, string[]> = {
  1: ['Londres', 'Birmingham', 'Manchester', 'Liverpool', 'Leeds', 'Sheffield', 'Bristol', 'Nottingham', 'Newcastle', 'Leicester'],
  2: ['Tokio', 'Osaka', 'Kioto', 'Yokohama', 'Nagoya', 'Sapporo', 'Fukuoka', 'Hiroshima', 'Sendai', 'Kobe'],
  3: ['Delhi', 'Bombay', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow'],
  4: ['Copenhague', 'Odense', 'Aarhus', 'Aalborg', 'Esbjerg', 'Randers', 'Kolding', 'Horsens', 'Vejle', 'Roskilde'],
};

export const CIUDADES: CiudadGuardada[] = Object.entries(NOMBRES_POR_PAIS).flatMap(([idPais, nombres]) => {
  const inicio = (Number(idPais) - 1) * 10 + 1;
  return nombres.map((nombre, indice) => ({
    id: inicio + indice,
    nombre,
    id_pais: Number(idPais),
  }));
});

export const HISTORIAL_INICIAL: HistorialBusqueda[] = [
  { id: 5, pais: 'Japón', ciudad: 'Kioto', presupuesto: '3.200.000', fecha: '2026-12-02' },
  { id: 4, pais: 'Dinamarca', ciudad: 'Copenhague', presupuesto: '4.800.000', fecha: '2026-11-18' },
  { id: 3, pais: 'India', ciudad: 'Jaipur', presupuesto: '2.150.000', fecha: '2026-10-09' },
  { id: 2, pais: 'Inglaterra', ciudad: 'Londres', presupuesto: '5.600.000', fecha: '2026-09-03' },
  { id: 1, pais: 'Japón', ciudad: 'Tokio', presupuesto: '6.400.000', fecha: '2026-08-15' },
];

const TASAS_DESDE_COP: Record<string, number> = {
  COP: 1,
  DKK: 0.00171,
  GBP: 0.000192,
  INR: 0.0206,
  JPY: 0.0368,
};

const NOMBRES_MONEDA: Record<string, string> = {
  COP: 'Colombian Peso',
  DKK: 'Danish Krone',
  GBP: 'British Pound Sterling',
  INR: 'Indian Rupee',
  JPY: 'Japanese Yen',
};

type PerfilClima = [number, number, number, number, string];

const CLIMA: Record<string, PerfilClima> = {
  Londres: [9.4, 81, 4.6, 8000, 'cielo nublado'],
  Birmingham: [8.1, 84, 3.8, 7000, 'llovizna'],
  Manchester: [7.6, 86, 5.1, 6000, 'lluvia ligera'],
  Liverpool: [8.8, 83, 6.2, 9000, 'viento y nubes'],
  Leeds: [6.9, 80, 4.1, 8000, 'nubes dispersas'],
  Sheffield: [7.2, 82, 3.9, 7500, 'cielo nublado'],
  Bristol: [10.1, 78, 4.4, 10000, 'parcialmente nublado'],
  Nottingham: [7.8, 83, 3.6, 8000, 'niebla'],
  Newcastle: [6.4, 79, 5.8, 10000, 'cielo claro'],
  Leicester: [7.5, 82, 3.7, 7000, 'nubes dispersas'],
  Tokio: [12.8, 58, 2.4, 10000, 'cielo claro'],
  Osaka: [13.5, 61, 2.1, 10000, 'algunas nubes'],
  Kioto: [11.2, 64, 1.6, 9000, 'cielo claro'],
  Yokohama: [12.4, 60, 3.2, 10000, 'viento suave'],
  Nagoya: [11.8, 59, 2.2, 10000, 'cielo claro'],
  Sapporo: [1.4, 74, 3.8, 8000, 'nieve ligera'],
  Fukuoka: [13.9, 63, 2.9, 10000, 'parcialmente nublado'],
  Hiroshima: [12.1, 62, 2, 10000, 'cielo claro'],
  Sendai: [8.6, 68, 3.4, 9000, 'nubes dispersas'],
  Kobe: [13.2, 60, 2.7, 10000, 'cielo claro'],
  Delhi: [18.5, 48, 2.2, 4000, 'calima'],
  Bombay: [28.4, 62, 3.1, 6000, 'humedad y nubes'],
  Bangalore: [22.6, 58, 2.4, 8000, 'parcialmente nublado'],
  Chennai: [27.8, 71, 3.6, 7000, 'nubes dispersas'],
  Kolkata: [23.1, 66, 1.8, 5000, 'calima'],
  Hyderabad: [24.4, 52, 2.1, 7000, 'cielo claro'],
  Pune: [23.8, 49, 2, 8000, 'cielo claro'],
  Ahmedabad: [25.2, 42, 2.6, 6000, 'cielo claro'],
  Jaipur: [20.7, 38, 2.9, 7000, 'cielo claro'],
  Lucknow: [19.4, 55, 1.7, 4500, 'niebla ligera'],
  Copenhague: [4.8, 86, 5.2, 9000, 'nubes y viento'],
  Odense: [4.2, 88, 4.4, 8000, 'llovizna'],
  Aarhus: [3.6, 87, 5.8, 10000, 'cielo nublado'],
  Aalborg: [3.1, 85, 6.1, 10000, 'viento fresco'],
  Esbjerg: [5.2, 84, 7.4, 10000, 'viento fuerte'],
  Randers: [3.4, 89, 4.1, 7000, 'niebla'],
  Kolding: [4, 88, 4.6, 8000, 'lluvia ligera'],
  Horsens: [3.8, 87, 4.3, 8000, 'nubes dispersas'],
  Vejle: [3.9, 88, 3.9, 7500, 'llovizna'],
  Roskilde: [4.6, 86, 4.8, 9000, 'parcialmente nublado'],
};

function coincide(nombre: string, busqueda: string): boolean {
  return nombre.toLocaleLowerCase('es').includes(busqueda.trim().toLocaleLowerCase('es'));
}

export function filtrarPaises(busqueda = ''): Pais[] {
  return PAISES
    .filter((pais) => coincide(pais.nombre, busqueda))
    .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
}

export function filtrarCiudades(idPais: number, busqueda = ''): Ciudad[] {
  return CIUDADES
    .filter((ciudad) => ciudad.id_pais === Number(idPais) && coincide(ciudad.nombre, busqueda))
    .map(({ id, nombre }) => ({ id, nombre }))
    .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
}

export function tasaDeCambio(baseCurrency: string): TasaDeCambio {
  const base = baseCurrency.toUpperCase();
  const conversion_rates = base === 'COP'
    ? { ...TASAS_DESDE_COP }
    : { [base]: 1, COP: TASAS_DESDE_COP[base] ? 1 / TASAS_DESDE_COP[base] : 1 };

  return {
    result: 'success',
    base_code: base,
    conversion_rates,
  };
}

export function informacionMoneda(code: string): string {
  return NOMBRES_MONEDA[code.toUpperCase()] ?? code;
}

export function climaDe(ciudad: string): ClimaActual {
  const perfil = CLIMA[ciudad] ?? [16, 65, 3, 10000, 'nubes dispersas'];
  return {
    main: { temp: perfil[0], humidity: perfil[1] },
    wind: { speed: perfil[2] },
    visibility: perfil[3],
    weather: [{ description: perfil[4] }],
  };
}
