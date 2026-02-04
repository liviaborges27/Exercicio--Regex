//Encontrar todas as sequências de 3 dígitos seguidos (ex.: 456, 789).
//Nome: Lívia Borges Matos

let texto = "Livia 17 anos em 2026, ela tera 123 dias para se preparar e 456 noites";
let resultado = texto.match(/\b\d{3}\b/g)
console.log(resultado);