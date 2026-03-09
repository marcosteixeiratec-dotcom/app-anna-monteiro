document.addEventListener("DOMContentLoaded", () => { 
carregarHistorico(); 
});

async function carregarHistorico(){

const lista = document.getElementById("listaNotas");

lista.innerHTML = "Carregando...";

const { data, error } =
await window.supabaseClient
.from("notas")
.select("*")
.order("data", { ascending:false });


if(error){

console.log(error);

lista.innerHTML = "Erro ao carregar notas";

return;

}


if(!data || data.length===0){

lista.innerHTML="Nenhuma nota cadastrada";

return;

}


lista.innerHTML="";


data.forEach(nota => {

const item = document.createElement("div");

item.className="nota-historico";


const dataFormatada =
nota.data
? new Date(nota.data+"T00:00:00").toLocaleDateString("pt-BR")
: "-";


const status = nota.forma_pagamento || "-";

const codigo = nota.codigo || "-";


item.innerHTML = `

<div class="nota-info">

<strong>Paciente: ${nota.paciente || "-"}</strong>

<p>Médico: ${nota.medico || "-"}</p>

<p>Data: ${dataFormatada}</p>

<p>Status: ${status}</p>

<p>Códigos: ${codigo}</p>

</div>

<button class="btn-pdf">PDF</button>

`;


item
.querySelector(".btn-pdf")
.addEventListener("click", ()=> gerarPDF(nota));


lista.appendChild(item);

});

}



function gerarPDF(nota){

const { jsPDF } = window.jspdf;

const doc = new jsPDF();


const logo = new Image();

/* CAMINHO CORRIGIDO */

logo.src = "logo_principal.png";


logo.onload = function(){

const larguraLogo = 80;

const alturaLogo =
(logo.height/logo.width) * larguraLogo;


doc.addImage(
logo,
"PNG",
(doc.internal.pageSize.width-larguraLogo)/2,
10,
larguraLogo,
alturaLogo
);


criarConteudo(alturaLogo+20);

}


logo.onerror = function(){

criarConteudo(20);

}



function criarConteudo(marginTop){

const procedimento = nota.procedimento || "-";

const codigo = nota.codigo || "-";

const status = nota.forma_pagamento || "-";


const dataNota =
nota.data
? new Date(nota.data+"T00:00:00").toLocaleDateString("pt-BR")
: "-";


const valor =
nota.valor
? `R$ ${Number(nota.valor).toFixed(2)}`
: "R$ 0,00";


let y = marginTop;


doc.setFontSize(18);

doc.text(
"Nota de Instrumentação",
105,
y,
{align:"center"}
);

y+=10;


doc.setLineWidth(0.5);

doc.line(20,y,190,y);

y+=10;


doc.setFontSize(12);


const linhas = [

["Paciente:", nota.paciente || "-"],

["Cirurgião:", nota.medico || "-"],

["Hospital:", nota.hospital || "-"],

["Procedimento:", procedimento],

["Códigos:", codigo],

["Data:", dataNota],

["Valor:", valor],

["Status:", status]

];


linhas.forEach(([label, valorLinha])=>{


if(label==="Status:"){

doc.setTextColor(
status.toLowerCase()==="pago"
? "#008000"
: "#FF0000"
);

}else{

doc.setTextColor(0,0,0);

}


doc.text(label,20,y);

doc.text(valorLinha,60,y);

y+=10;

});


y+=5;


doc.setTextColor(0,0,0);

doc.line(20,y,190,y);

y+=10;


doc.setFontSize(10);

doc.text(
"Documento gerado automaticamente pelo sistema.",
105,
doc.internal.pageSize.height-20,
{align:"center"}
);


const nomeArquivo =
`nota-${(nota.paciente||"cirurgia")
.replace(/[^a-z0-9]/gi,'_')}.pdf`;


doc.save(nomeArquivo);

}

}