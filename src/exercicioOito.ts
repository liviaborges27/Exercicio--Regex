//Identificar todas as palavras que começam com letra maiúscula.
//Nome: Lívia Borges Matos

let texto = "Gato cachorro Casa";
let resultado = texto.match(/\b[A-Z][a-zA-Z]*/g);
console.log(resultado);