let dado1 = parseInt(Math.random() * 6 + 1);
let dado2 = parseInt(Math.random() * 6 + 1);
let counter = 1;

do {
  console.log(dado1, dado2);
  counter++;
  dado1 = parseInt(Math.random() * 6 + 1);
  dado2 = parseInt(Math.random() * 6 + 1);
} while (dado1 !== dado2);

console.log(
  `Os dados foram jogados ${counter} vezes e o número repetido é ${dado1}!`
);
