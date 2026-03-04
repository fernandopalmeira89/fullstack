const corpoPagina = document.body
console.log(corpoPagina);
 

{
    // const corAzuli = '#52C9EB';
    const corParagon = '#' + Math.floor(Math.random()*1677215).toString(16);
 
 
    corpoPagina.style.backgroundColor = corParagon;
};

const btncontador = document.getElementById('btncontador');
const paragrafo = document.querySelector('p');
let contador = 0;
btncontador.addEventListener('click', function()
{
    contador = contador+1; // tambem pode ser feito dessa forma(contador++)
    paragrafo.innerText='contador:'+contador;
});
const botaozerarcontador = document.getElementById('botaozerarcontador');
botaozerarcontador.addEventListener('click', function(){

    contador = contador - contador;
    paragrafo.innerText = 'contador:' + contador;
})
const somar = document.getElementById('somar');
const valorpreenchido1 = document.getElementById('numero1');
const valorpreenchido2 = document.getElementById('numero2');
const resultado = document.getElementById('resultado');
    somar.addEventListener('click', function(){
        const valor1 = Number(valorpreenchido1.value);
        const valor2 = Number(valorpreenchido2.value);
        const soma = valor1 + valor2 ;
        resultado.innerText = 'resultado: ' + soma;
    });