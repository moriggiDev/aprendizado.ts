// O tipo "any" desliga a verificação de tipos (Evite usar!)

let valorQualquer: any = "texto";
valorQualquer = 123;      // funciona
valorQualquer = true;     // funciona
valorQualquer = null;     // funciona

// 1. Por que usar "any" é perigoso?

// 2. Declare uma variável "resultado" do tipo any e 
// vá mudando seu valor para diferentes tipos
let resultado = 123;
let resultado2 = "sucesso";
let resultado3 = false;

console.log(`Resultado 1: ${resultado}, Resultado 2: ${resultado2}, Resultado 3: ${resultado3}`);

// 3. Agora declare uma variável "resultadoSeguro" sem "any" e 
// tente fazer a mesma coisa. O que acontece?

let resultadoSeguro: string = "sucesso";
let resultadoSeguro2: number = 123456;
let resultadoSeguro3: boolean = true;

console.log(`Resultado 1: ${resultadoSeguro}, Resultaado 2: ${resultadoSeguro2}, Resultado 3: ${resultadoSeguro3}`);