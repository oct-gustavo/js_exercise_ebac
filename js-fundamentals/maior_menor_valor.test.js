const { indicesMaiorMenor } = require('./maior_menor_valor');

describe('indicesMaiorMenor', () => {
  test('encontra os índices do maior e do menor valor', () => {
    expect(indicesMaiorMenor([7, 2, 9, 4])).toEqual({ indiceMaior: 2, indiceMenor: 1 });
  });

  test('maior no começo e menor no meio', () => {
    expect(indicesMaiorMenor([9, 1, 5])).toEqual({ indiceMaior: 0, indiceMenor: 1 });
  });

  test('menor no final', () => {
    expect(indicesMaiorMenor([5, 9, 1])).toEqual({ indiceMaior: 1, indiceMenor: 2 });
  });

  test('funciona com array de dois elementos', () => {
    expect(indicesMaiorMenor([1, 2])).toEqual({ indiceMaior: 1, indiceMenor: 0 });
  });

  test('com um único elemento, os dois índices são 0', () => {
    expect(indicesMaiorMenor([5])).toEqual({ indiceMaior: 0, indiceMenor: 0 });
  });

  test('funciona com números negativos', () => {
    expect(indicesMaiorMenor([-3, -10, -1])).toEqual({ indiceMaior: 2, indiceMenor: 1 });
  });

  test('funciona com números decimais', () => {
    expect(indicesMaiorMenor([1.5, 0.2, 3.7])).toEqual({ indiceMaior: 2, indiceMenor: 1 });
  });

  test('com array vazio, retorna índices 0 (comportamento atual da função)', () => {
    expect(indicesMaiorMenor([])).toEqual({ indiceMaior: 0, indiceMenor: 0 });
  });
});