const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
numero_de_pares = 0
numero_de_impares = 0
for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 === 0) {
        numero_de_pares++
    } else {
        numero_de_impares++
    }
}
console.log(numero_de_pares)
console.log(numero_de_impares)