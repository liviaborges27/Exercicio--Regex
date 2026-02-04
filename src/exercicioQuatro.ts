//Achar todas as palavras que terminam com “s”.
//Nome: Lívia Borges Matos

let texto = "Livia é integrante da steel bulls";
let resultado = texto.match(/\w*s\b/g);
console.log(resultado);