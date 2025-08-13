

const carro = ['uno', 'celta', 'kiwid'];


console.log(carro.unshift('ranger')); //Adiciona no ínicio 
console.log(carro);

console.log(carro.shift()); //Remove o ultimo
console.log(carro);

console.log(carro.push('Sienna')); //Adiciona no ínicio
console.log(carro);

console.log(carro.pop()); //Remove o ultimo 
console.log(carro);


//Desestruturando
const carros = ['uno', 'celta', 'palio'];

const [uno, celta, palio] = carros;

console.log(uno);
console.log(celta);
console.log(palio);


