/* 
Ciclos en Javascript

Ciclo For:

    for(iterador; condicion; incremento){
        codigo a ejecutar
    }

    for(indice in coleccion){
        codigo a ejecutar
    }

    for(valor of coleccion){
        codigo a ejecutar
    }

Ciclo While:

    while(condicion){
        codigo a ejecutar
    }

    do {
        codigo a ejecutar
    } while(condicion)

*/

/* 
console.log(1)
console.log(2)
console.log(3)
console.log(4)
console.log(5)
console.log(6)
console.log(7)
console.log(8)
console.log(9)
console.log(10) 
*/
//        1               2            4
for(let numero = 1; numero <= 10; numero++){ // numero++, numero = numero + 1, numero+=1
    //       3
    console.log(numero)
}

let estudiantes = ["Bea", "Angelica", "Mikel", "Andres", "Juan", "Gabriel", "Jose", "Jerimar", "Romina", "Luis"]

console.log(estudiantes[0])
console.log(estudiantes[1])
console.log(estudiantes[2])

for(let indice = 0; indice < estudiantes.length; indice++){
    console.log(estudiantes[indice])
}

for(let indice in estudiantes){
    console.log(indice)
    console.log(estudiantes[indice])
}

for(let valor of estudiantes){
    console.log(valor)
}

/* While */

let numero = 1;
while(numero <= 10){
    console.log(numero)
    numero+=1
}

let indice = 0;
while(indice < estudiantes.length){
    console.log(estudiantes[indice])
    indice++
}

numero = 1
do {
    console.log(numero)
    numero++
} while(numero <= 10)

indice = 0
do {
    console.log(estudiantes[indice])
    indice++
} while (indice < estudiantes.length)

/* forEach */

estudiantes.forEach((valor, indice, arreglo) => {
    console.log("Valor: ", valor)
    console.log("Indice: ", indice)
    console.log("Arreglo: ", arreglo)
})

let arregloNuevo = estudiantes.map((valor) => valor)

console.log(arregloNuevo)
