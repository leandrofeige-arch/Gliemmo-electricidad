// src/utils/numberToWords.js

// Convierte montos en números a texto en pesos para los recibos
export function numeroALetras(monto) {
  const unidades = ['', 'UN', 'DOS', 'TRES', 'CUATRO', 'CINCO', 'SEIS', 'SIETE', 'OCHO', 'NUEVE'];
  const decenas = ['', 'DIEZ', 'VEINTE', 'TREINTA', 'CUARENTA', 'CINCUENTA', 'SESENTA', 'SETENTA', 'OCHENTA', 'NOVENTA'];
  const diezA19 = ['DIEZ', 'ONCE', 'DOCE', 'TRECE', 'CATORCE', 'QUINCE', 'DIECISEIS', 'DIECISIETE', 'DIECIOCHO', 'DIECINUEVE'];
  const centenas = ['', 'CIENTO', 'DOSCIENTOS', 'TRESCIENTOS', 'CUATROCIENTOS', 'QUINIENTOS', 'SEISCIENTOS', 'SETECIENTOS', 'OCHOCIENTOS', 'NOVECIENTOS'];

  let num = Math.floor(Math.abs(monto));
  if (num === 0) return 'CERO PESOS';
  if (num === 100) return 'CIEN PESOS';

  function ConvertirGrupo(n) {
    let output = '';
    if (n >= 100) {
      output += centenas[Math.floor(n / 100)] + ' ';
      n %= 100;
    }
    if (n >= 10 && n <= 19) {
      output += diezA19[n - 10] + ' ';
    } else if (n >= 20) {
      output += decenas[Math.floor(n / 10)];
      if (n % 10 > 0) output += ' Y ' + unidades[n % 10];
      output += ' ';
    } else if (n > 0) {
      output += unidades[n] + ' ';
    }
    return output;
  }
  let texto = '';
  if (num >= 1000000) {
    let millones = Math.floor(num / 1000000);
    texto += millones === 1 ? 'UN MILLON ' : ConvertirGrupo(millones) + 'MILLONES ';
    num %= 1000000;
  }
  if (num >= 1000) {
    let miles = Math.floor(num / 1000);
    texto += miles === 1 ? 'MIL ' : ConvertirGrupo(miles) + 'MIL ';
    num %= 1000;
  }
  if (num > 0) {
    texto += ConvertirGrupo(num);
  }

  return `PESOS ${texto.trim()} CON 00/100 M.N.`;
}

// Devuelve la prioridad de la obra para ordenarlas (1: Pendiente, 2: Colegio, 3: Entregada)
export function obtenerPrioridadObra(o) {
  if (o.estadoEntregado) return 3;
  if (o.estadoEnColegio) return 2;
  return 1;
}