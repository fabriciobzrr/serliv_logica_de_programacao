// Jogue dois dados quantas vezes forem necessárias até que a soma dos pontos dos dados seja um número par por 10 vezes. Quantas vezes os dados foram jogados?

// Armazena a resposta final, que conta o total de vezes que os dados foram jogados, independente da soma ser par ou não.
let dicePlayed = 0;
// Armazena a quantidade de vezes que a soma dos dados resulta em um número par.
// Essa variável irá ser a nossa condição de parada do loop.
let sumPair = 0;

// O loop while irá repetir o bloco de código dentro dele, enquanto a soma dos dados que resulta em um número par, for menor que 10.
// Enquanto a condição for verdadeira o loop continua. Caso mude para falso, o loop termina.
while (sumPair < 10) {
  // Cria uma variável para cada dado e simula a jogada gerando um número inteiro de 1 a 6.
  // Math.randon() gera um número decimal entre 0 e 1
  // Multiplicamos esse número por 6 para termos um número de 0 a 5 e somamos +1 para temos um número de 1 a 6.
  // Math.floor() arredonda para baixo garantindo um número inteiro de 1 a 6.
  const dice1 = Math.floor(Math.random() * 6 + 1);
  const dice2 = Math.floor(Math.random() * 6 + 1);
  // Mostra o número de jogadas, o valor do dado 1 e do dado 2 e as somas pares.
  console.log(dicePlayed, dice1, dice2, sumPair);
  // Se o valor de dado 1 for igual ao dado 2, passa para a próxima iteração.
  if (dice1 === dice2) {
    continue;
  }

  // Calcula a soma dos dois resultados dos dados jogados.
  const result = dice1 + dice2;

  // Usando o operador de módulo (%), retorna o resto da divisão.
  // Se o resto da divisão da soma dos dois dados por 2 for igual a 0, significa que o número é par pois é divisível por 2.
  if (result % 2 === 0) {
    // Se a soma for par, acrescenta ou soma 1 a variável que armazena a quantidade de vezes que a soma dos dados for um número par.
    sumPair++;
  }

  dicePlayed++;
}
console.log(`Foram ${dicePlayed} jogadas para obter 10 somas pares.`);
