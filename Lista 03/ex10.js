function calcularNotaFinal(nome, nota1, nota2, nota3){
    let media = (nota1 + nota2 + nota3) / 3;
    if(media >= 6){
        return (`${nome} | Média: ${media} | Aprovado`);
    }else if(media >= 4){
        return (`${nome} | Média: ${media} | Recuperação`);
    }else{
        return (`${nome} | Média: ${media} | Reprovado`);
    }
}
console.log(calcularNotaFinal("Ana",8,8,8));
console.log(calcularNotaFinal("Bruno",5,5,5));
console.log(calcularNotaFinal("Carla",3,3,3));