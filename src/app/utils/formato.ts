export function parsePresupuestoCop(valor: string | number | null | undefined): number {
  if (typeof valor === 'number') {
    return Number.isFinite(valor) ? valor : 0;
  }
  if (!valor) {
    return 0;
  }

  const limpio = valor.replace(/\s/g, '').replace(/\./g, '').replace(',', '.');
  const numero = Number.parseFloat(limpio);
  return Number.isFinite(numero) ? numero : 0;
}

export function formatearPresupuestoHistorial(valor: string | number): string {
  const numero = Math.round(parsePresupuestoCop(valor));
  return new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }).format(numero);
}

export function formatearMontoLocal(valor: number): string {
  if (!Number.isFinite(valor)) {
    return '—';
  }
  return valor.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function formatearTasa(valor: number): string {
  if (!Number.isFinite(valor)) {
    return '—';
  }
  return new Intl.NumberFormat('es-CO', {
    minimumSignificantDigits: 2,
    maximumSignificantDigits: 4,
  }).format(valor);
}

export function fechaIsoLocal(fecha = new Date()): string {
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  const dia = String(fecha.getDate()).padStart(2, '0');
  return `${fecha.getFullYear()}-${mes}-${dia}`;
}

export function formatearFecha(fecha: string): string {
  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fecha);
  if (!partes) {
    return fecha;
  }
  const meses = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const mes = meses[Number(partes[2]) - 1];
  if (!mes) {
    return fecha;
  }
  return `${Number(partes[3])} ${mes} ${partes[1]}`;
}
