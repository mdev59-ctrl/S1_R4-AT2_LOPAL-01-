let senha1; 
 senha1= Number(prompt("Digite uma senha "));

 let senha2;
   senha2=Number(prompt("Digite a senha novamente "));
  
  if(isNaN(senha2)) {
    alert("Você não digitou um numero, digite novamente um número válido.")

  } else{
    
    if(senha2 == senha1){
     
    

     alert(`"Acesso permitido"`)
     
    }
    else{
       
       alert (`"Acesso negado, senha incorreta."`)
  
    }

  }
  

    
   


