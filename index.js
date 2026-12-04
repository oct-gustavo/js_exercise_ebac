// 1. MDC (algoritmo de Euclides)
function mdc(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

// 2. Índice do maior e do menor valor
function indicesMaiorMenor(array) {
  let indiceMaior = 0;
  let indiceMenor = 0;

  for (let i = 1; i < array.length; i++) {
    if (array[i] > array[indiceMaior]) indiceMaior = i;
    if (array[i] < array[indiceMenor]) indiceMenor = i;
  }

  return { indiceMaior, indiceMenor };
}

// 3. Soma dos múltiplos de 5 ou 7 abaixo de 1000
function somaMultiplos(limite = 1000) {
  let soma = 0;
  for (let i = 1; i < limite; i++) {
    if (i % 5 === 0 || i % 7 === 0) soma += i;
  }
  return soma;
}

// Testes
console.log(mdc(48, 18));                       // 6
console.log(indicesMaiorMenor([7, 2, 9, 4]));   // { indiceMaior: 2, indiceMenor: 1 }
console.log(somaMultiplos());                   // 156361