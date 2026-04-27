let valor
let cashBack 
let desconto 
 valor=Number(prompt("Digite o valor de sua compra"));
  
  if(isNaN(valor)) {
    alert("Você não digitou um numero, digite novamente.")

  } else{
    
    if(valor>=150){
     desconto=valor * 0.02

     let novoValor 
     novoValor = valor - desconto 

     alert(`O valor do desconto é ${desconto.toFixed(2)}% e o seu novo valor é ${novoValor}`)
     
    }
    else{
       cashBack = valor *0.02
       alert (`O valor total é ${valor} e o seu cashback é ${cashBack.toFixed(2)}`)
  
    }

  }
  

    
   


