// Exercícios Nível Básico

// exercicio 1 - Contagem de 1 a 10

for(let i = 1; i <= 10; i++) {
    console.log(i);
}

// exercicio 2 - Tabuada de um número

let numero = Number(prompt("Digite um número: "));

for(let i = 1; i <= 10; i++) {
    console.log(`${numero} x ${i} = ${numero * i}`);
}
// exercicio 3 - Soma dos primeiros N números naturais

let numeroN = Number(prompt("Digite um número: "));

soma = 0;

let i = 1;

while (i <= numeroN) {
    soma += i;
    i++;
}

console.log("A soma de 1 até " + numeroN + " é: " + soma);

// Exercícios Nível Intermediário

// exercicio 1 - exibir os números pares de 1 a 50

for (let i = 1; i <=50; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// exercicio 3 - Contagem regressiva 

let numero2 = Number(prompt("Digite um número: "));

while (numero2 >= 0) {
    console.log(numero2);
    numero2--;
}

// exercicio 4 - Validação de senha 

let senhaCorreta = "5432";
let senhaDigitada = "";

while (senhaDigitada !== senhaCorreta) {
    senhaDigitada = prompt("Digite a senha: ");

    if (senhaDigitada !== senhaCorreta) {
        alert("Senha incorreta. Tente novamente");
    }
}