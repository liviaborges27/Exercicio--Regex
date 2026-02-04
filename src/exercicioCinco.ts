//Valide endereços de e-mail simples (ex.: teste@exemplo.com).
//Nome: Lívia Borges Matos

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

let emailErrado = "felisbertosouza123gmailcom";
let emailCerto = "felisberto@gmail.com";

console.log("Teste Errado:", emailRegex.test(emailErrado));
console.log("Teste Certo:", emailRegex.test(emailCerto));