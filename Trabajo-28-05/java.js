const productos = [
    {nombre: "laptop", precio: 1000, cantidad: 10, categoria: "Computadora"},
    {nombre: "MegaPc", precio: 1000, cantidad: 5, categoria: "Computadora"},
    {nombre: "mouse", precio: 20, cantidad: 67, categoria: "Periferico"},
    {nombre: "teclado", precio: 680, cantidad: 9, categoria: "Periferico"},
    {nombre: "chocolate", precio: 80, cantidad: 1987, categoria: "Comida"},
    {nombre: "queso", precio: 100, cantidad: 20, categoria: "Comida"}
];

const cp = productos.filter (index => index.categoria == 'Computadora');
const pe = productos.filter (index => index.categoria == 'Periferico');
const co = productos.filter (index => index.categoria == 'Comida');

const ventasCp= cp.reduce((acumulador,posicion) => acumulador+posicion.precio,0);
const ventasPe= pe.reduce((acumulador,posicion) => acumulador+posicion.precio,0);
const ventasCo= co.reduce((acumulador,posicion) => acumulador+posicion.precio,0);

console.log (ventasCp);
console.log (ventasPe);
console.log (ventasCo);

