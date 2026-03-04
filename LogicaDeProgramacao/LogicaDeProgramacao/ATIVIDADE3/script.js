const nomeJs = document.getElementById("nome");
const idadeJs = document.getElementById("idade");
const resultadoJs = document.getElementById("resultado")
const botaoOk = document.getElementById("botaoOk")
 
function calcularMaiorIdade()
{
    idade = parseInt(idadeJs.value)
    if (idade >= 18){
 
        paragrafo1 = document.createElement("p");
        paragrafo1.innerText = `Você é maior de idade`
        resultadoJs.appendChild(paragrafo1)
    }else {
        paragrafo2 = document.createElement("p");
        paragrafo1.innerText = `Você é menor de idade`
        resultadoJs.appendChild(paragrafo2)
        }
}
botaoOk.addEventListener("click", calcularMaiorIdade);