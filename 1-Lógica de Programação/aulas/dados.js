// Jogue dois dados quantas vezes forem necessárias até que a soma dos pontos dos dados seja um número par por 10 vezes. Quantas vezes os dados foram jogados?

let played = 0; // Variável que conta quantas vezes os dados foram jogados começando em 0.
let pair = 0; // Variável que conta quantas vezes a soma dos dados é par.

while (true) {
  // Força um loop infinito pois não sabemos quantas vezes os dados serão jogados.
  let dado1 = parseInt(Math.random() * 6 + 1); // Jogando o dado 1.
  let dado2 = parseInt(Math.random() * 6 + 1); // Jogando o dado 2.

  // Mostra o número jogado dos dados, o quantidade de vezes que o dado foi jogado e a quantidade de vezes que a soma dos 2 dados é par.
  console.log(dado1, dado2, played, pair);
  // Sempre que os dados forem jogados, acrescenta mais um para jogar novamente os dados.
  // Incrementa o contador de jogadas totais a cada iteração do loop.
  played += 1;

  // Se a soma dos dois dados for divisível por 2 e o resto da divisão for 0, isso quer dizer que é um número par.
  // Verifica se a soma dos dados é um número par usando o operador módulo (%).
  if ((dado1 + dado2) % 2 === 0) {
    // Soma ou incrementa 1 a variável que conta quantas vezes a soma dos dados é igual a um número par.
    // Incrementa a contagem de somas pares.
    pair++;
  }
  // Se o número de vezes da soma dos dados que forem pares, for maior ou igual a 10, para o loop usando break.
  // Checa se o critério de parada foi atingido (10 somas pares).
  if (pair === 10) {
    // Para o loop caso a condição acima seja atendida.
    break;
  }
}
console.log(`Foram jogados: ${played} vezes.`);
