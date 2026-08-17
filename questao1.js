const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let calcularMedia = (numeros) => {
    let soma = 0
    for (let i = 0; i < numeros.length; i++) {
        soma += numeros[i]
    }
    return soma / numeros.length
}
console.log(calcularMedia(numeros))