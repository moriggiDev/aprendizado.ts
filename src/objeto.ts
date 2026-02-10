// Objetos tem propriedades e cada propriedade tem um tipo

// Objeto tem tipagem explícita
let pessoa: { nome: string; idade: number; ativo: boolean } = {
  nome: "João",
  idade: 30,
  ativo: true,
};

console.log(`Pessoa: ${pessoa.nome}, Idade: ${pessoa.idade}, Ativo: ${pessoa.ativo}`);

// Inferência em objetos
let produto ={
    nome: "Mouse",
    preco: 50
};

console.log(`Produto: ${produto.nome}, Preço: ${produto.preco}`);
