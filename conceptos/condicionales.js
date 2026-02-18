/* 
Condiciones en Javascript

Los condicionales se utilizan para ejecutar diferentes bloques de codigo basado en cierta condicion

- 'if': Se utiliza para ejecutar un bloque de codigo si dicha condicion es verdadero

    if (condicion) {
        codigo a ejecutar
    }

- 'else if': Se utiliza para especificar una nueva condicion y si la primera no se cumple evalua la siguiente:

    if (condicion) {
        codigo
    } else if (condicion) {
        codigo 
    }

- 'else': Se utiliza para ejecutar un bloque de codigo si todas las condiciones anteriores son falsas

    if (condicion) {
        codigo
    } else {
        codigo    
    }

    if (condicion) {
        codigo
    } else if (condicion) {
        codigo 
    } else {
        codigo
    }

- Operador Ternario: es una forma corta de escribir una declaracion if-else

    condicion ? verdadero : falso

- Switch Case

Operadores de Comparacion

=== Estrictamente Igual (valor, tipo)
== Igual (valor)
!== Estrictamente Diferente (valor, tipo)
!= Diferente
>= mayor o igual que
<= menor o igual que
> mayor que
< menor que

Operadores Logicos

&& (and)  (condicion) && (condicion) // las dos condiciones deben ser verdadero
|| (or) (condicion) || (condicion) || (condicion) // que al menos una de las condiciones debe ser verdadero
!  (not) !condicion // devuelve la contraparte del resultado obtenido 

Table de la verdad

true && true => true
true && false => false
false && false => false

true || true => true
true || false => true
false || false => false


!true && !true => false
!true && !false => false
!false && !false => true

!true || !true => false
!true || !false => true
!false || !false => true

*/

// Uso del if
let hora = 16

if (hora < 12){
    console.log("Buenos Dias")
} else if (hora < 18){
    console.log("Buentas Tardes")
} else  {
    console.log("Buenas Noches")
}

let a = 10
let b = 8
let c = 12

if (a > b && a > c) {
    console.log("A es el mayor")
} else if ( b > c ) {
    console.log("B es el mayor")
} else {
    console.log("C es el mayor")
}

if (a > b || b > c || c > a) {
    console.log("Entrando en el if usando OR ")
} // Entrando en el if usanod OR

// Uso del operador ternario
let edad = 20
let mensaje = (edad >= 18) ? "Eres mayor de edad" : "Eres menor de Edad"

let calificacion = 85
let resultado = (calificacion >= 90) ? "Excelente" :
                (calificacion >= 80) ? "Muy Bien" :
                (calificacion >= 70) ? "Bien" : "Necesitas Estudiar"

console.log(resultado) // Muy Bien


let opcion = 3

switch(opcion){
    case 1:
        console.log("Entrando en la opcion 1")
        break;
    case 2:
        console.log("Entrando en la opcion 2")
        break;
    case 3:
        console.log("Entrando en la opcion 3")
        break;
    default:
        console.log("No ha seleccionado ninguna opcion")
        break
} // Entrando en la opcion 3
