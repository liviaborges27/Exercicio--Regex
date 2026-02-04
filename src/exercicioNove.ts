//Achar todas as ocorrências da palavra “car” ou “bus”.
//Nome: Lívia Borges Matos

let texto = "O car é blue, e o bus é pink";
let resultado = texto.match(/car|bus/g)
console.log(resultado);