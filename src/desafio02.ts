// Declare as variáveis sem tipagem explícita (deixe o TS inferir)

// 1. Uma variável "usuario" com o valor "Maria"
let usuario = "Maria"

// 2. Uma variável "pontos" com o valor 150
let pontos = 150                    // let pontos: number

// 3. Uma variável "premium" com o valor false
let premium = false                 // let premium: boolean

// 4. Passe o mouse sobre cada variável no VScode
// O que o TypeScript mostra para você?

// 5. Tente atribuir um valor de tipo diferente
// usuario = 999;      O que acontece?

//let usuario = 999;  // Erro: Type 'number' is not assignable to type 'string'

console.log(`Usuário: ${usuario}, Pontos: ${pontos}, Premium: ${premium}`);