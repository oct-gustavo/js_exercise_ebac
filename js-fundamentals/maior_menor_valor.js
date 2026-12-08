// Desafio 2: dado um array numérico sem valores repetidos,
// descobrir o índice do maior valor e o índice do menor valor.

function indicesMaiorMenor(array) {
  let indiceMaior = 0;
  let indiceMenor = 0;

  for (let i = 1; i < array.length; i++) {
    if (array[i] > array[indiceMaior]) indiceMaior = i;
    if (array[i] < array[indiceMenor]) indiceMenor = i;
  }

  return { indiceMaior, indiceMenor };
}

if (require.main === module) {
  console.log(indicesMaiorMenor([7, 2, 9, 4])); // { indiceMaior: 2, indiceMenor: 1 }
}

module.exports = { indicesMaiorMenor };
