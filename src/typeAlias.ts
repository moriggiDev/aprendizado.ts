// Em vez de repetir a estrutura toda vez:
type Produto = {
    nome: string;
    preco: number;
    estoque: number;
};

// Agora você pode usar assim:
let notebook: Produto = {
    nome: "Notebook Dell",
    preco: 3000,
    estoque: 10
};

let mouse: Produto = {
    nome: "Mouse Logitech",
    preco: 80,
    estoque: 50
};

console.table([notebook, mouse]);