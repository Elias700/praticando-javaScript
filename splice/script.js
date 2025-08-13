


const months = ['jan', 'march', 'april', 'june'];

months.splice(1, 0,'fev')
console.log(months);
//1 posição que vai ser acrescentado o valor
//Na segunda posição quando coloca o 0 remove e quando coloca o 1 não remove.

months.splice(4, 1, ',may');
console.log(months);

//array.splice(início, quantidadeRemover, item1, item2, ...)

