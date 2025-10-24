// Selecionamos o campo onde vamos mostrar os números e resultados da calculadora
const display = document.getElementById("display");
// Aqui, estamos pegando o elemento HTML com o ID "display", que é o campo onde o usuário verá o que está digitando e os resultados. O "display" é a tela da calculadora.

// Selecionamos todos os botões da calculadora
const buttons = document.querySelectorAll(".button");
// A função querySelectorAll seleciona todos os elementos da página que têm a classe "button". Ou seja, todos os botões da calculadora que vamos clicar.

let currentInput = "";
// Criamos uma variável chamada "currentInput" para armazenar o que o usuário digita ou clica na calculadora.
// Inicialmente, ela está vazia, porque ninguém digitou nada ainda.

// Agora, vamos adicionar um "evento" para cada botão. O evento acontece quando alguém clica no botão.
buttons.forEach((button) => {
  // A função forEach passa por cada botão e faz algo com ele.
  button.addEventListener("click", () => {
    // Para cada botão que é clicado, queremos fazer alguma coisa. Vamos criar uma função que executa quando o botão é clicado.

    const value = button.textContent;
    // A variável "value" pega o texto dentro do botão. Ou seja, se o botão é "1", "C", "+" ou "=",
    // o valor armazenado em "value" será o que está escrito dentro do botão.

    // Agora, vamos decidir o que acontece dependendo do valor do botão.

    if (value === "C") {
      // Se o botão for "C" (que é o botão de limpar), vamos limpar a tela.
      currentInput = ""; // Limpamos a variável "currentInput", que contém tudo o que foi digitado até agora.
    } else if (value === "←") {
      // Se o botão for "←" (que é o botão de apagar um caractere), vamos remover o último número ou operador.
      currentInput = currentInput.slice(0, -1);
      // A função "slice(0, -1)" pega a string "currentInput" e a corta, removendo o último caractere.
    } else if (value === "=") {
      // Se o botão for "=", queremos calcular a operação.
      try {
        // Usamos "try" para tentar executar o código e evitar que o programa quebre se houver um erro.
        currentInput = eval(currentInput).toString();
        // A função "eval()" tenta "avaliar" (calcular) a expressão dentro da string "currentInput".
        // Por exemplo, se o usuário digitou "2+2", o "eval()" vai calcular o resultado e vai substituir "currentInput" por "4".
        // A função "toString()" transforma o resultado em texto, para que possamos exibir no display.
      } catch {
        // Se algo der errado (por exemplo, se a expressão for inválida, como "2++2"), o "catch" vai capturar o erro.
        currentInput = "Erro"; // Nesse caso, mostramos "Erro" na tela.
      }
    } else {
      // Se o botão for qualquer outro valor (números ou operadores), vamos apenas adicionar esse valor à tela.
      currentInput += value;
      // A variável "currentInput" recebe o valor do botão clicado e o adiciona ao final da string atual.
      // Por exemplo, se o botão for "3", e "currentInput" estava vazio, agora será "3".
    }

    // Finalmente, depois que fizemos o que o botão pediu, vamos atualizar o display (a tela) da calculadora.
    display.value = currentInput;
    // O "display.value" é o campo onde mostramos o que foi digitado ou o resultado da operação.
    // Então, estamos dizendo ao navegador para mostrar na tela a variável "currentInput", que contém o que o usuário digitou ou o resultado da operação.
  });
});
