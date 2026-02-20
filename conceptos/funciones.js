/*  

Funciones en JavaScript

En JavaScript, una función es un bloque de código diseñado para realizar una tarea específica. Las funciones pueden ser declaradas utilizando la palabra clave function, o pueden ser expresiones de función asignadas a variables. También existen las funciones flecha (arrow functions) que ofrecen una sintaxis más concisa.

1. Declaración de Función:
function nombreDeLaFuncion(parametros) {
    // Código a ejecutar
}

2. Expresión de Función:
const nombreDeLaFuncion = function(parametros) {
    // Código a ejecutar
};

3. Función Flecha:
const nombreDeLaFuncion = (parametros) => {
    // Código a ejecutar
};

Las funciones pueden aceptar parámetros y devolver valores utilizando la palabra clave return. Además, las funciones en JavaScript son objetos de primera clase, lo que significa que pueden ser asignadas a variables, pasadas como argumentos a otras funciones y retornadas desde otras funciones.

*/
/* Ejemplo Funcion */

function saludar(){
    return "Hola Mundo desde Javascript"
}

console.log(saludar()) // Hola Mundo desde Javascript


const imprimirNombre = function(nombre){
    return `Hola, ${nombre}`
}

console.log(imprimirNombre('Luis Javier')) // Hola, Luis Javier

const sumar = (a, b) => {
    return a + b
}

console.log(sumar(10, 10)) // 20

const restar = (a, b) => a - b 

console.log(restar(100, 34)) // 66


/* Parametros */

const operacion = (fn, a, b) => {
    return fn(a, b)
}

console.log(operacion(sumar, 34, 22))
console.log(operacion(restar, 45, 12))
console.log(operacion((a, b) => a * b, 24, 10))

const bienvenida = (nombre, apellido = "Doe") => {
    return `Hola mi nombre es ${nombre} ${apellido}`
}

console.log(bienvenida("John", "Doe"))
console.log(bienvenida("Jane"))