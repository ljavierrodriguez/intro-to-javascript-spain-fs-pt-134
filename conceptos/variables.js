/* 
Variables en Javascript

En javascript, las variables son contenedores que nos permite almacenar datos. Podemos declarar una variable utilizando las palabras clave var, let o const

- var: Tiene un alcance de funcion y puede ser redeclarada y reasignada
- let: Tiene un alcance de bloque y puede ser reasignado pero no puede ser redeclarada dentro del mismo bloque
- const: Tiene un alcande de bloque y no puede ser reasignado ni redeclarado. Permite asignar valores que no deben cambiar

*/

// Usando Var
var nombre = "Juan"
console.log(nombre) // Salida: Juan

// Usando Let
let edad = 44
console.log(edad) // 44

// Usando Const
const PI = 3.1416
console.log(PI) // 3.1416

// Intentar cambiar o reasignar una variable const resulta en error
// PI = 3.12 // Esto causa un error

// Las variables nos permite agrupar diferentes tipos de datos
let estaAbierto = true
let notas = [12, 18, 21, 10, 23] // Array
let persona = {
    nombre: "Anna",
    apellido: "Smith",
    edad: 39,
    esSoltera: true
} // Object

console.log(persona.edad) // 39
console.log(persona["nombre"]) // Anna

let estudiantes = [
    { nombre: "Pedro", apellido: "Perez" },
    { nombre: "Maria", apellido: "Rojas" },
    { nombre: "Anna", apellido: "Perez" },
]

// Imprimir el primer estudiante
console.log(estudiantes[0]) // { nombre: "Pedro", apellido: "Perez" }

console.log(estaAbierto) // Boolean
console.log(notas) // [12, 18, 21, 10, 23]
console.log(persona) // { nombre: 'Anna', apellido: 'Smith', edad: 39, esSoltera: true }

// Imprimir el nombre del segundo estudiante
console.log(estudiantes[1].nombre) // Maria
console.log(estudiantes[1]["apellido"]) // Rojas

// Asignar el valor del nombre
estudiantes[1].nombre = "Pedro"
estudiantes[1]["apellido"] = "Ortega"
estudiantes[1].edad = 30
console.log(estudiantes[1].edad)