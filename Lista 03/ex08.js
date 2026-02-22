function verificarMaioridade(nome, idade){
    if(idade <= 17){
        return (`${nome} (${idade} anos) : menor de idade.`);
    }else{
        return (`${nome} (${idade} anos) : maior de idade.`);
    }
}
console.log(verificarMaioridade("Pedro", 15));
console.log(verificarMaioridade("Lucas", 18));
console.log(verificarMaioridade("Julia", 25));