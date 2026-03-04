const nomeJs = document.getElementById("nome");
const resultadoJs = document.getElementById("resultado");
const salarioJs = (document.getElementById("salario"));
const totalVendaJs = (document.getElementById("totalVenda"));
const botaoCalcularHtml = document.getElementById("calcular");

//Adição do evento de console para escuta do evento clieck do usuário no botão calcular


//Preparação das variáveis que serão utilizadas no processo
//Declaração e inicialização das variáveis

function Atividade02() {

    let comissao = 0.75;
    let salarioComissao = parseFloat(totalVendaJs.value)* comissao;
    
    let paragrafo1 = document.createElement("p");
    paragrafo1.innerText = `O nome do Vendedor é ${nomeJs.value}`;
    resultadoJs.appendChild(paragrafo1);

    let paragrafo2 = document.createElement("p");
    paragrafo2.innerText = `O salario do ${nomeJs.value} é = ${salarioJs.value}`;
    resultadoJs.appendChild(paragrafo2);

    let paragrafo3 = document.createElement("p");
    paragrafo3.innerText = `O total de vendas realizadas pelo ${nomeJs.value} é = ${totalVendaJs.value}`;
    resultadoJs.appendChild(paragrafo3);

    let paragrafo4 = document.createElement("p");
    paragrafo4.innerText = `O valor de sua comissão é ${salarioComissao} - ${nomeJs.value}`;
    resultadoJs.appendChild(paragrafo4);

}
botaoOk.addEventListener("click", Atividade02);