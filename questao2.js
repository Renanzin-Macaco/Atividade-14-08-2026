const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let menornumero = numeros[0]
let maiornumero = numeros[0]
for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] < menornumero) {
        menornumero = numeros[i]
    }
    if (numeros[i] > maiornumero) {
        maiornumero = numeros[i]
    }
}
console.log(menornumero)
console.log(maiornumero)