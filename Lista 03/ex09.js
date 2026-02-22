function calcularArea(base, altura){
    return area = base * altura;
}
function classificarArea(area){
    if(area <= 50){
        return (`Área: ${area} - Pequena`);
    }else if(area <= 200){
        return (`Área: ${area} - Média`);
    }else{
        return (`Área: ${area} - Grande`);
    }
}
calcularArea(5,5);
console.log(classificarArea(area));
calcularArea(10,10);
console.log(classificarArea(area));
calcularArea(30,20);
console.log(classificarArea(area));