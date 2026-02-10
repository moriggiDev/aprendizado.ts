// 1. Crie um type Alias chamado "Usuario" com:
// - id: number
// - nome: string
// - email: string
// - ative: boolean

type Usuario = {
    id: number;
    nome: string;
    email: string;
    ativo: boolean;
};

// 2. Crie 2 usuários usando esse tipo

let usuario1: Usuario = {
    id: 1,
    nome: "Elias",
    email: "elias@gmail.com",
    ativo: true
};

let usuario2: Usuario = {
    id: 2,
    nome: "Alice",
    email: "alice@gmai.com",
    ativo: false
};

// 3. Crie um array de Usuários com esses 2 usuários
let usuarios: Usuario[] = [usuario1, usuario2];

// 4. Faça um loop que imprime apenas os usuários ativos
for (const usuario of usuarios) {
    if (usuario.ativo) {
        console.log(usuario.nome);
    }
};
