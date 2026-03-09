document.addEventListener("DOMContentLoaded", () => {

carregarUltimasCirurgias()

})



/* ============================= */
/* SALVAR CIRURGIA */
/* ============================= */

async function salvarCirurgia(){

const paciente =
document.getElementById("pacienteCirurgia").value.trim()

const medico =
document.getElementById("medicoCirurgia").value.trim()

const hospital =
document.getElementById("hospitalCirurgia").value.trim()

const procedimento =
document.getElementById("procedimentoCirurgia").value.trim()

const data =
document.getElementById("dataCirurgia").value

const status =
document.querySelector('input[name="statusCirurgia"]:checked').value



if(!paciente || !medico || !hospital || !procedimento || !data){

alert("Preencha todos os campos")

return

}



const { error } =
await window.supabaseClient
.from("cirurgias")
.insert([{

paciente,
medico,
hospital,
procedimento,
data,
status

}])


if(error){

console.error(error)

alert("Erro ao salvar cirurgia")

return

}


alert("Cirurgia agendada com sucesso!")



/* LIMPAR CAMPOS */

document.getElementById("pacienteCirurgia").value = ""

document.getElementById("medicoCirurgia").value = ""

document.getElementById("hospitalCirurgia").value = ""

document.getElementById("procedimentoCirurgia").value = ""

document.getElementById("dataCirurgia").value = ""



carregarUltimasCirurgias()

}





/* ============================= */
/* CARREGAR CIRURGIAS */
/* ============================= */

async function carregarUltimasCirurgias(){

const painel =
document.getElementById("listaCirurgiasModal")

if(!painel) return


painel.innerHTML = "Carregando..."



const { data, error } =
await window.supabaseClient

.from("cirurgias")

.select("*")

.order("created_at",{ascending:false})

.limit(10)



if(error){

console.error(error)

painel.innerHTML = "Erro ao carregar"

return

}



if(!data || data.length === 0){

painel.innerHTML = "Nenhuma cirurgia agendada"

return

}



painel.innerHTML = ""



data.forEach(c => {

const div = document.createElement("div")

div.style.marginBottom = "15px"



const dataFormatada =
new Date(c.data+"T00:00:00")
.toLocaleDateString("pt-BR")



const statusCor =
c.status === "Confirmado"
? "green"
: "orange"



div.innerHTML = `

<strong>${c.paciente}</strong><br>

${c.procedimento}<br>

${dataFormatada}<br>

<span style="color:${statusCor}">
${c.status}
</span>

`


painel.appendChild(div)

})

}



/* ============================= */
/* MODAL CIRURGIAS */
/* ============================= */

function abrirCirurgias(){

document.getElementById("modalCirurgias").style.display = "flex"

carregarUltimasCirurgias()

}



function fecharCirurgias(){

document.getElementById("modalCirurgias").style.display = "none"

}