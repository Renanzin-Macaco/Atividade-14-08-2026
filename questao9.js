const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let deslocarDireita = (numeros, x) => {
    let resultado = [];
    for (let i = numeros.length - x; i < numeros.length; i++) {
        resultado[resultado.length] = numeros[i];
    }
    for (let i = 0; i < numeros.length - x; i++) {
        resultado[resultado.length] = numeros[i];
    }
    return resultado;
}
let resultado = deslocarDireita(numeros, 2);
console.log(resultado);