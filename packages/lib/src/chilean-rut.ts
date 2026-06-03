const MULTIPLIERS = [2, 3, 4, 5, 6, 7];

export function limpiarRut(rut: string): string {
  return rut.replace(/[.\-\s]/g, "").toUpperCase();
}

export function calcularDV(cuerpo: string): string {
  const digits = cuerpo.replace(/\D/g, "");
  let suma = 0;
  let i = 0;
  for (let pos = digits.length - 1; pos >= 0; pos--) {
    suma += Number(digits[pos]) * MULTIPLIERS[i % MULTIPLIERS.length];
    i++;
  }
  const resto = 11 - (suma % 11);
  if (resto === 11) return "0";
  if (resto === 10) return "K";
  return String(resto);
}

export function validarRut(rut: string): boolean {
  const limpio = limpiarRut(rut);
  if (limpio.length < 2) return false;
  const cuerpo = limpio.slice(0, -1);
  const dv = limpio.slice(-1);
  if (!/^\d+$/.test(cuerpo)) return false;
  return calcularDV(cuerpo) === dv;
}

export function formatRut(rut: string): string {
  const limpio = limpiarRut(rut);
  if (limpio.length < 2) return rut;
  const cuerpo = limpio.slice(0, -1);
  const dv = limpio.slice(-1);
  const conPuntos = cuerpo.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${conPuntos}-${dv}`;
}
