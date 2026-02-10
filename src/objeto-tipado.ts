// 1. crie um objeto"carro" com tipagem explícita contendo:
let carro: { marca: string; modelo: string; ano: number; ligado: boolean } = {
    marca: "Fiat",
    modelo: "Palio",
    ano: 2016,
    ligado: false
};

console.log(carro);   

// 2. Tente adicionar uma propriedade que não foi declarada:
// carro.cor = "vermelho";
// O que acontece?

//carro.push("vermelha"); 
//carro.cor = "vermelha";

/*

interface Carro {
    marca: string;
    modelo: string;
    ano: number;
    ligado: boolean;
}

let meuCarro: Carro = {
    marca: "Fiat",
    modelo: "Palio",
    ano: 2015,
    ligado: false
};

console.log(meuCarro);

*/

//meuCarro.push("vermelha"); // Erro: Property 'push' does not exist on type 'Carro'.
//meuCarro.cor = "vermelha"; // Erro: Property 'cor' does not exist on type 'Carro'.


interface Carro {
    marca: string;
    modelo: string;
    ano: number;
    ligado: boolean;
    cor?: string;
}

let meuCarro: Carro = {
    marca: "Volkswagen",
    modelo: "Gol",
    ano: 2012,
    ligado: false,
    cor: "branca"
};

meuCarro.cor = "vermelha";

console.log(meuCarro);