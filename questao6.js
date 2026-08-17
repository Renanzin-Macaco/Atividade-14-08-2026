const numeros1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const numeros2 = [43, 2, 19, 5, 49, 7, 19, 10, 19, 8]
let CompararListas = (numeros1, numeros2) => {
    let numerosComuns = []
    for (let i = 0; i < numeros1.length; i++) {
        for (let j = 0; j < numeros2.length; j++) {
            if (numeros1[i] === numeros2[j]) {
                numerosComuns.push(numeros1[i])
                break
            }
        }
    }
    return numerosComuns
}

let numerosComuns = CompararListas(numeros1, numeros2)
console.log(numerosComuns)