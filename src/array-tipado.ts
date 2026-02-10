// Complete os exercícios abaixo
// 1. Crie um array de strings chamado "linguagens" com 3 linguagens de programação
let linguagens: string[] = ["JavaScript", "TipeScript", "Python"];
console.log(linguagens);

// 2. Adicione mais uma linguagem ao array usando .push()
linguagens.push("Java");
console.log("Linguagens:", linguagens);

// 3. Tente adicionar um número as array
//  linguagem.push(123);
// O que acontece?
//linguagem.push(123); // Erro: Argument of type 'number' is not assignable to parameter of type 'string'

// 4. Crie um array de números chamado "notas" com as notas: 7.5, 8.0, 9.5
let notas: number[] = [7.5, 8.0, 9.5];

// 5. Calcule a média das notas (some tudo e divida por 3)
let media = (notas[0]! + notas[1]! + notas[2]!) / 3;

console.log("Notas:", notas);
console.log("A média das notas é:", media);
