// Desafio 1: calcular o MDC (máximo divisor comum) entre dois números
// Usa o algoritmo de Euclides: mdc(a, b) = mdc(b, a % b) até o resto ser 0.

function mdc(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);

  while (b !== 0) {
    [a, b] = [b, a % b];
  }

  return a;
}

if (require.main === module) {
  console.log(mdc(48, 18)); // 6
}

module.exports = { mdc };