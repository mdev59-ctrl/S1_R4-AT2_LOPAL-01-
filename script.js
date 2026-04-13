let numero;
numero = Number(prompt("Digite um número inteiro"));

if(isNaN(numero )) {

    alert("Você não digitou um número");

}

else {
    if (numero %2 ==0) {
      alert("É um número par");
}
 else {
    alert("É um número impar");
 }
}

