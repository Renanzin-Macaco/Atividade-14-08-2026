const numeros = [8, 29, 52, 58, 29, 18, 82, 81, 25, 95]
let ordenarCrescente = (numeros) => {
    for (let i = 0; i < numeros.length - 1; i++) {
        for (let j = 0; j < numeros.length - 1 - i; j++) {
            if (numeros[j] > numeros[j + 1]) {
                let temp = numeros[j];
                numeros[j] = numeros[j + 1];
                numeros[j + 1] = temp;
            }
        }
    }
    return numeros;
}
console.log(ordenarCrescente(numeros))