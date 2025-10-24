let myVar = +prompt("Número:");
let operation = prompt("Operador: ");

if (!isNaN(myVar)) {
  if (myVar > 0) {
    if (operation === "+") {
      for (let i = 0; i < 11; i++) {
        let resultado = myVar + i;
        console.log(`${myVar} ${operation} ${i} = ${resultado}`);
      }
    } else if (operation === "-") {
      for (let i = 0; i < 11; i++) {
        let resultado = myVar - i;
        console.log(`${myVar} ${operation} ${i} = ${resultado}`);
      }
    } else if (operation === "*") {
      for (let i = 0; i < 11; i++) {
        let resultado = myVar * i;
        console.log(`${myVar} ${operation} ${i} = ${resultado}`);
      }
    } else if (operation === "/") {
      let resultado = myVar / i;
      for (let i = 0; i < 11; i++) {
        console.log(`${myVar} ${operation} ${i} = ${resultado}`);
      }
    } else {
      console.log(`Digite uma operação válida.`);
    }
  } else {
    console.log(`Digite um número maior que zero.`);
  }
} else {
  console.log(`Digite um número válido.`);
}
