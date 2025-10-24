let n = 5;

// Número pares com for
for (let i = 1; i <= 1000; i += 1) {
  const result = n * i;
  console.log(`${n} * ${i} = ${result}`);
  if (i % 10 === 0 && i > 0) {
    console.log("-----------------------");
  }
}
