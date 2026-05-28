const precios = [100, 200, 300];

const conIva = precios.map (precio=> {
    return precio*1.22 ;
});
console.log (precios);
console.log (conIva);

const sinIva = conIva.map(skibi=> {
    return skibi*0.02;
})
console.log (sinIva);

const persona = {nombre: "Ana", edad: 25, email: "ana@gmail.com"};
console.log (persona.nombre);

const productos = [
    {nombre: "laptop", precio: 1000, stock: 10},
    {nombre: "mouse", precio: 20, stock: 67},
    {nombre: "teclado", precio: 80, stock: 1987}
];

productos[1].precio=2000;

const lowStock= productos.filter(
    index=> index.stock <=10
);
const caros= productos.filter (
    p => p.precio >= 50
);

console.log (caros);
console.log (lowStock);

productos[0].precio=2000;

const impares=[2,7,5,99,57];
const iguales = impares.map(posicion => posicion);
const triple = impares.map(posicion => posicion*3);
const filtrados = impares .filter (posicion => posicion > 10);
const total= impares.reduce((acumulados,posicion) => acumulados+posicion);
