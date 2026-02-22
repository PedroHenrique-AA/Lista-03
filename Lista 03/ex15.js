alunos = ['Ana', 'Bruno', 'Carla', 'Diego'];

function cadastrar(arr, nome){
    if(arr.includes(nome)){
        console.log(`"${nome}" já está cadastrada.`);
    }else{
        arr.push(nome);
        console.log(`Aluno "${nome}" cadastrado.`);
    }
}
cadastrar(alunos, "Felipe");
cadastrar(alunos, "Ana");

function listar(arr){
    console.log("--- Lista de Alunos ---");
    for(let i = 0; i < arr.length; i++){
        console.log(`${i+1}. ${arr[i]}`);
    }
}
listar(alunos);

function buscar(arr, nome){
    let posicao = arr.indexOf(nome);
    if(posicao !== -1){
        return `Busca "${nome}": posição ${posicao+1}`;
    }else{
        return `Busca "${nome}": não encontrado`;
    }
}
console.log(buscar(alunos, "Carla"));
console.log(buscar(alunos, "Zara"));