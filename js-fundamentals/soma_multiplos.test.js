const { somaMultiplos } = require('./soma_multiplos');

describe('somaMultiplos', () => {
  test('usa limite 1000 por padrão e retorna 156361', () => {
    expect(somaMultiplos()).toBe(156361);
  });

  test('o resultado com limite explícito 1000 é o mesmo do padrão', () => {
    expect(somaMultiplos(1000)).toBe(somaMultiplos());
  });

  test('soma múltiplos de 5 ou 7 abaixo de 10 (5 + 7)', () => {
    expect(somaMultiplos(10)).toBe(12);
  });

  test('o limite é exclusivo: 35 não entra com limite 35', () => {
    // 5+10+15+20+25+30 = 105 e 7+14+21+28 = 70
    expect(somaMultiplos(35)).toBe(175);
  });

  test('múltiplos de 5 e 7 ao mesmo tempo (35) são somados só uma vez', () => {
    // 5..35 = 140, 7..35 = 105, menos 35 duplicado
    expect(somaMultiplos(36)).toBe(210);
  });

  test('retorna 0 quando não há múltiplos abaixo do limite', () => {
    expect(somaMultiplos(5)).toBe(0);
    expect(somaMultiplos(1)).toBe(0);
  });

  test('retorna 0 para limite zero', () => {
    expect(somaMultiplos(0)).toBe(0);
  });
});