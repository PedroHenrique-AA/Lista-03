const numeros = [8, 3, 15, 7, 22, 4, 11];
function analisarArray(arr){
let soma = 0;
let maior = arr[0];
let menor = arr[0];
for(let i = 0; i < arr.length; i++){
    soma += arr[i];
    if(arr[i] > maior){
        maior = arr[i];
    }
    if(arr[i] < menor){
        menor = arr[i];
    }
}
console.log(`Soma total: ${soma}`);
console.log(`Maior número: ${maior}`);
console.log(`Menor número: ${menor}`);
}

analisarArray(numeros);