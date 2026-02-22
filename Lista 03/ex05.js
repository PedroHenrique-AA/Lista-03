function tabuadaDoCinco(n){
    let tabuada;
    for(let i = 1;i <= 10;i++){
        tabuada = i * n;
        console.log(`${n} x ${i} = ${tabuada}`);
    }
}
tabuadaDoCinco(5);