//Localizar palavras com exatamente 4 letras.
//Nome: Lívia Borges Matos

let texto = "Livia 17 anos em 2026, ela tera 123 dias para se preparar e 456 noites";
let resultado = texto.match(/\b[a-zA-Z]{4}\b/g)
console.log(resultado);