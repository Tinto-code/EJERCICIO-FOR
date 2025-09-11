/* 1. Algoritmo para imprimir números del 1 al 10.*/

console.log ("\n" + 'Ejercicio 1 ' + "\n");
for (var cont = 1; cont <= 10; cont ++){

   
   console.log (cont + " ");

} 

/* 2. Algoritmo para sumar los primeros 10 números.*/

console.log ("\n" + 'Ejercicio 2 ' + "\n");

let suma = 0;

for (let i = 1; i <= 10; i++) {
  suma = suma + i;
}
console.log("La suma de los primeros 10 números es: " + suma);

/* 3. Algoritmo para generar la tabla de un numero dado por argumento en una función. */

console.log ("\n" + 'Ejercicio 3 ' + "\n");

function tablaDeMultiplicar(numero) {
    
    console.log (" Tabla del  " + numero);
    
    for (let i = 1; i <= 10; i++) {
        console.log(" " + numero + " X " + i + " = " + numero * i);
    }
}
tablaDeMultiplicar(5);

/* 4. Algoritmo para contar ocurrencias de 'a' en un texto.*/

console.log ("\n" + 'Ejercicio 4 ' + "\n");

let repeticiones_de_a = 0;
let texto = "Felipe es cakalán . y Jesus tambien."
for (let i = 0; i <= texto.length; i++) {
    if (texto[i] == "a" || texto[i] == "A" || texto[i] == "á") {
        repeticiones_de_a++;
    }
}
console.log("El texto '" + texto + "', tiene un total de " + repeticiones_de_a + " letras 'a'.");

/* 5. Algoritmo para calcular el factorial de un número.*/

console.log ("\n" + 'Ejercicio 5' + "\n");

let numero = 10;
let factorial = 1;
for (let i = 1; i <= numero; i++) {
    factorial *= i;
    console.log(factorial);
}
console.log("El factorial de " + numero + " es " + factorial);

/* 6. Escribe una función que reciba un array de números y devuelva un nuevo array 
que contenga solo los números pares. */

console.log ("\n" + 'Ejercicio 6 ' + "\n");

function pares(arrayNum) {

    let pares = [];
    for (let i = 0; i < arrayNum.length; i++) {
        if (arrayNum[i] % 2 == 0) {
            pares.push(arrayNum[i]);
           
        }
    }
    console.log("Los numeros pares son: " + pares);
}
let arrayPar= [2, 9, 15, 35, 40, 55, 60];
pares(arrayPar);

/* 7. Implementa una función que calcule la suma de los cuadrados de 
los primeros N números naturales. */

console.log ("\n" + 'Ejercicio 7 ' + "\n");

function sumaCuadrados(numero) {

    let sumaNum = 0;

    for (let contador = 1; contador <= numero; contador++) {
        console.log(contador*contador);
        sumaNum += contador * contador;
        console.log(sumaNum + " + ");
    }
    console.log("La suma de los numeros al cuadrado del 1 al " + numero + " es de " + sumaNum);
}
sumaCuadrados(20);

/*  8. Escribe una función que calcule la potencia de un número (base^exponente) 
utilizando un ciclo for, sin usar el operador de potencia **. */

console.log ("\n" + 'Ejercicio 8 ' + "\n");

function potenciacion(base, exponente) {

    let potencia = 1;
    for (let i = 0; i < exponente; i++) {
        potencia *= base;
    }
    console.log("El resultado de la portenciacion es: " + potencia);
}

potenciacion(16, 4);


/* 9. Desarrolla una función que genere y devuelva los primeros N términos
 de la serie de Fibonacci. */

console.log ("\n" + 'Ejercicio 9 ' + "\n");

function Fibonacci(numero) {

    let serieFibonacci = [0, 1];
    let resultado = 0;
    let container = 1;

    for (let i = 2; i < numero; i++) {
        serieFibonacci[i] = serieFibonacci[i - 1] + serieFibonacci[i - 2]
    }
    console.log("La serie fibonacci del numero " + numero + " es " + serieFibonacci+'.');
}

Fibonacci(13);


/* 10. Desarrolla una función que genere el total de las tablas de 
multiplicar dado un numero entero. */

console.log ("\n" + 'Ejercicio 10 ' + "\n");

function totalTablasIterativo(numero, hasta = 10) {

    let total = 0;

    for (let a = 1; a <= numero; a++) {

        for (let b = 1; b <= hasta; b++) {

            total += a * b;
        }
    }
    console.log(total);;
}

totalTablasIterativo(4)


