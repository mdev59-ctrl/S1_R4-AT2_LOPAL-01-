let altura
  altura=Number(prompt("Digite sua altura"));
  
  if(isNaN(altura)) {
    alert("Você não digitou um numero, digite novamente um número válido.")

  } else{
    
    if(altura>=1.40){
     
    

     alert(`"Sua altura é maior que 1.40, pode entrar no brinquedo."`)
     
    }
    else{
       altura <= 1.40 
       alert (`"Sua altura é menor que 1.40, não pode entrar no brinquedo."`)
  
    }

  }
  

    
   


