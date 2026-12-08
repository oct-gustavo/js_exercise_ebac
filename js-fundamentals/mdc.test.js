const { mdc } = require('./mdc');

describe('mdc', () => {
  test('calcula o MDC de dois números positivos', () => {
    expect(mdc(48, 18)).toBe(6);
  });

  test('a ordem dos argumentos não altera o resultado', () => {
    expect(mdc(18, 48)).toBe(6);
  });

  test('retorna 1 para números primos entre si', () => {
    expect(mdc(7, 13)).toBe(1);
  });

  test('retorna o próprio número quando os dois são iguais', () => {
    expect(mdc(10, 10)).toBe(10);
  });

  test('retorna o menor quando ele divide o maior', () => {
    expect(mdc(100, 25)).toBe(25);
  });

  test('quando um dos números é zero, retorna o outro', () => {
    expect(mdc(0, 5)).toBe(5);
    expect(mdc(5, 0)).toBe(5);
  });

  test('retorna 0 quando os dois números são zero', () => {
    expect(mdc(0, 0)).toBe(0);
  });

  test('trata números negativos pelo valor absoluto', () => {
    expect(mdc(-48, 18)).toBe(6);
    expect(mdc(48, -18)).toBe(6);
    expect(mdc(-48, -18)).toBe(6);
  });
});