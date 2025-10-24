let ano = 2024;
let count = 0;
for (let i = 1004; i <= ano; i += 4) {
  count++;
  // console.log(i);
  if ((i % 4 === 0 && i % 100 !== 0) || i % 400 === 0) {
    console.log(`${i} = Bissexto`);
  } else {
    console.log(`${i} = Não Bissexto`);
  }
  // console.log(count);
}
