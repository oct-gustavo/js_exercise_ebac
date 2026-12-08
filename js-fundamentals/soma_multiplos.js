// Desafio 3: soma de todos os múltiplos de 5 ou 7 abaixo de 1000.
// O operador || garante que números múltiplos de 5 e 7 (como 35)
// sejam somados apenas uma vez.

function somaMultiplos(limite = 1000) {
  let soma = 0;

  for (let i = 1; i < limite; i++) {
    if (i % 5 === 0 || i % 7 === 0) soma += i;
  }

  return soma;
}

if (require.main === module) {
  console.log(somaMultiplos()); // 156361
}

module.exports = { somaMultiplos };