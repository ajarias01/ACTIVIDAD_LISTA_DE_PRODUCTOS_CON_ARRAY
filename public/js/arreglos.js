//declarar un arreglo
//              0        1        2         3
var frutas = ["uva", 'pera', 'manzana', 'banana'];

//acceder a los valores del arreglo
// console.log(frutas[3]);

//agregar elementos a nuestro array
frutas.push('kiwi');
// "uva", 'pera', 'manzana', 'banana', 'kiwi'
frutas.unshift('fresa');
// "fresa", "uva", 'pera', 'manzana', 'banana', 'kiwi'

frutas.pop();

frutas.shift();

var frutasForEach = frutas.forEach(function(fruta){
    return fruta;
});

console.log('==================================')

var frutasMap = frutas.map(function(fruta){
    return fruta.toUpperCase();
});
console.log(frutas);
console.log(frutasMap);
