function calcAreaRetangulo(base, altura) {
  if (typeof base !== "number" || typeof altura !== "number") {
    throw Error("Digite apenas números para calcular a área do retângulo!")
  }
  return base * altura
}

function calcAreaTriangulo(base, altura) {
  if (typeof base !== "number" || typeof altura !== "number") {
    throw Error("Digite apenas números para calcular a área do triângulo!")
  }
  return (base * altura) / 2
}

function calcAreaCircle(raio) {
  if (typeof raio !== "number") {
    throw Error("Digite apenas números para calcular a área do círculo!")
  }
  return Math.PI * raio ** 2
}
