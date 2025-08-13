

const name = 'Elias Ribeiro'
const media1 = 9
const media2 = 5
const total = (media1 + media2) / 2

function CalculoMedia (){
    if(total < 4){
        console.log(`${name} reprovado!`)
    } else if (total >= 4 && total < 7){
        console.log(`${name} em recuperação!`);
    } else if (total >= 7){
        console.log(`${name} aprovado!`);
    } else {
        console.log('[ERRO] aluno não cadastrado');   
    }
}

CalculoMedia()

//Quando tem else if apenas a primeira opção que for verdadeira vai ser exibida.

//-------------------------------------------------------------


function verificarPermissoes(idade) {
    if (idade != Number(idade)) {
      console.log("Por favor, insira uma idade válida.");
    } else if (idade >= 18) {
      console.log("Você é maior de idade. Acesso completo permitido.");
    } else if (idade >= 13 && idade <= 17) {
      console.log("Você é um adolescente. Acesso limitado.");
    } else {
      console.log("Você é menor de 13 anos. Acesso negado.");
    }
  }
  
  // Testando a função com diferentes idades
  verificarPermissoes(20); // maior de idade
  verificarPermissoes(15); // adolescente
  verificarPermissoes(10); // criança
  verificarPermissoes("abc"); // entrada inválida
  

  //-------------------------------------------------------------


  function verificarSinal(numero) {
    if (numero > 0) {
      console.log(numero + " é um número positivo.");
    } else if (numero < 0) {
      console.log(numero + " é um número negativo.");
    } else {
      console.log(numero + " é zero.");
    }
  }
  
  verificarSinal(5);   // 5 é um número positivo
  verificarSinal(-3);  // -3 é um número negativo
  verificarSinal(0);   // 0 é zero








