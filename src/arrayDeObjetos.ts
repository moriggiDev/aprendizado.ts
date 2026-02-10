// Complete os exercícios

// 1. crie um array de objetos chamado "alunos" contendo 3 alunos
//    Cada objeto deve ter: nome (string), e nota (number)
//    Exemplo: { nome: "Ana", nota: 8.5 }

interface Aluno {
    nome: string;
    nota: number;
}

const alunos: Aluno[] = [
    {nome: "Ana", nota: 8.5},
    {nome: "Bruno", nota: 7.0},
    {nome: "Carla", nota: 9.2}
];

//console.log(alunos[0]?.nota);
//console.log(alunos);
console.table(alunos);

// 2. Use um loop for para imprimir o nome de cada aluno
for (let i = 0; i < alunos.length; i++) {
    console.log(alunos[i]?.nome);
};

// 3. Calcule a média de todas as notas
let soma = 0;

// 1. Percorrer o array e somar as notas
for (let i = 0; i < alunos.length; i++) {
    soma += alunos[i]?.nota ?? 0;  // soma = soma + nota atual
};

// 2. Dividir a soma pelo número de alunos
const media = soma / alunos.length;

console.log("Média das notas:", media);

// 4. Encontre o aluno com a maior nota
// Dica: use Math.max() ou um loop
let maiorNota = 0;
let alunoComMaiorNota: Aluno | null = null;

for (let i = 0; i < alunos.length; i++) {
    if (alunos[i]?.nota && alunos[i]!.nota > maiorNota) {
        maiorNota = alunos[i]!.nota;
        alunoComMaiorNota = alunos[i]!;
    }
}

console.log("Aluno com maior nota:", alunoComMaiorNota);