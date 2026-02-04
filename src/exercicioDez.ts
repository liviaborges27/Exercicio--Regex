//Extrair o conteúdo entre parênteses (ex.: (texto aqui)).
//Nome: Lívia Borges Matos

let texto = "(texto que está dentro do parênteses)";

let limpo = texto.replace(/[()]/g, "");

console.log(limpo); 