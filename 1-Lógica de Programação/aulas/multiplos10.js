for (let i = 0; i <= 100; i++) {
  if (i % 10 === 0) {
    continue;
  }
  console.log(i);
  let numSort = Math.floor(Math.random() * 100 + 1);
  console.log(`Sorteado: ${numSort} Resto ${i % numSort}`);
  if (i % numSort === 0) {
    break;
  }
}
