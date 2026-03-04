const calcular = document.getElementById('calcular');
const operacao = document.getElementById('operacao');
const primeiroNumero = document.getElementById('primeiroNumero');
const segundoNumero = document.getElementById('segundoNumero');
const resultado = document.getElementById('resultado');



//Declarar as variáveis
let operacaoJs = "";
let primeiroNumeroJs = 0;
let segundoNumeroJs = 0;
let resultadoJs = 0;

function RealizarOperacao()
{
    //Atualizar o conteúdo das variáveis
    operacaoJs = operacao.value;
    primeiroNumeroJs = parseFloat(primeiroNumero.value);
    segundoNumeroJs = parseFloat(segundoNumero.value);

    if((operacaoJs == "dividir") && (segundoNumeroJs == 0))
    {
        alert("A divisão por zero não é possível");
    }

    //Realiza a operação utilizando (if then else)
    if(operacaoJs == "somar")
    {
        resultadoJs = primeiroNumeroJs + segundoNumeroJs;
    }
    else
    {
    if(operacaoJs == "subtrair")
    {
        resultadoJs = primeiroNumeroJs - segundoNumeroJs;
    }
    else
    {
    if(operacaoJs == "multiplicar")
    {
        resultadoJs = primeiroNumeroJs * segundoNumeroJs;
    }
    else
    {
    if(operacaoJs == "dividir")
    {
        resultadoJs = primeiroNumeroJs / segundoNumeroJs;
    }
    else
    {
        alert("Operação Inválida")
        return;
    }
    }
    }
}
resultado.innerText = resultadoJs
}
    

calcular.addEventListener("click", "RealizarOperacao");
