const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let ordem_inversa = numeros => {
    const lista_invertida = []
    for (let i = numeros.length - 1; i >= 0; i--) {
        lista_invertida.push(numeros[i])
    }
    return lista_invertida
}

console.log(ordem_inversa(numeros))