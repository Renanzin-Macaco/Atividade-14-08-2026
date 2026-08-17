const numeros = [1, 2, 2, 3, 4, 5, 6, 6, 7, 8, 9, 10, 10]
let listaNumerosRepetidos = []
let numerosRepetidos = numeros => {
    for (let i = 0; i < numeros.length; i++) {
        for (let j = i + 1; j < numeros.length; j++) {
            if (numeros[i] === numeros[j] && !listaNumerosRepetidos.includes(numeros[i])) {
                listaNumerosRepetidos.push(numeros[i])
            }
        }
    }
    return listaNumerosRepetidos
}

console.log(numerosRepetidos(numeros))