//Array de strigs
let frutas: string[] = ["maçã", "banana", "laranja"];
console.log(`Frutas: ${frutas.join(", ")}`);

//Array de números
let numeros: number[] = [1, 2, 3, 4, 5];
console.log(numeros);

//Sintaxe alternativa (mesma coisa)
let cores: Array<string> = ["azul", "vermelho", "verde"];
console.log(cores);

// Inferência de Arrays
let cidade = ["São Paulo", "Rio de Janeiro", "Brasilia"];
console.log(cidade);

//Array de booleanos
let respostas: boolean[] = [true, false, true];
console.log(respostas);

/* Regras e Boas Práticas:

    Verificação Simples: Use console.log(numeros) para ver a estrutura e os valores atuais.

    Acesso por Índice: Para verificar um número específico, use console.log(numeros[0]) (lembrando que o primeiro índice é sempre 0).

    Tamanho do Array: Use console.log(numeros.length) para confirmar quantos itens existem no array.

    Visualização em Tabela: Se o array for grande, use console.table(numeros) para uma visualização mais organizada e profissional.
    
    O método .join() é usado para converter um array em uma string, unindo todos os seus elementos.*/