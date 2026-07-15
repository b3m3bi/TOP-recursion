function fibs(n){
    if(n === 0) return [0];
    if(n === 1) return [1];
    const resultado = [0, 1];
    for(let i = 0; i < n - 2; i++){
        resultado.push(resultado[i] + resultado[i + 1])
    }
    return resultado;
}

function fibsRec(n){
    if(n === 1) return [0];
    if(n === 2) return [0, 1];
    const seq = [...fibsRec(n-1)];
    seq.push(seq[n - 3] + seq[n - 2])
    return seq;
}

console.log(fibs(10));
console.log(fibsRec(10));