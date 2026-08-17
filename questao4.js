const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let valor = 5
let valor_encontrado = numeros.includes(valor)
if (valor_encontrado) {
    console.log(`O valor ${valor} foi encontrado no array.`)
} else {
    console.log(`O valor ${valor} não foi encontrado no array.`)
}
const index = numeros.indexOf(valor)
if (index !== -1) {
    console.log(`O valor ${valor} está localizado no índice ${index}.`)
}