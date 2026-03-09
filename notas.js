// =============================
// SALVAR NOTA
// =============================
async function salvarNota() {
    const paciente = document.getElementById("paciente")?.value.trim();
    const hospital = document.getElementById("hospital")?.value.trim();
    const medico = document.getElementById("medico")?.value.trim();
    const procedimento = document.getElementById("procedimento")?.value.trim();
    const data = document.getElementById("data")?.value;
    const valorInput = document.getElementById("valor")?.value.trim();
    const codigo = document.getElementById("codigo")?.value.trim();

    const statusPagamento = document.querySelector('input[name="statusPagamento"]:checked')?.value || "Falta pagar";

    if(!paciente || !hospital || !medico || !procedimento || !data || !valorInput){
        alert("Preencha todos os campos obrigatórios.");
        return;
    }

    const valor = parseFloat(valorInput.replace(",", "."));
    if(isNaN(valor)){
        alert("Digite um valor válido.");
        return;
    }

    const { error } = await window.supabaseClient.from("notas").insert([{
        paciente, hospital, medico, procedimento, data, valor, codigo, forma_pagamento: statusPagamento
    }]);

    if(error){
        console.error(error);
        alert("Erro ao salvar: " + error.message);
        return;
    }

    alert("Nota salva com sucesso!");

    document.getElementById("paciente").value = "";
    document.getElementById("hospital").value = "";
    document.getElementById("medico").value = "";
    document.getElementById("procedimento").value = "";
    document.getElementById("data").value = "";
    document.getElementById("valor").value = "";
    document.getElementById("codigo").value = "";
    document.querySelector('input[name="statusPagamento"][value="Pago"]').checked = true;

    carregarNotas();
}

// =============================
// CARREGAR NOTAS
// =============================
async function carregarNotas() {
    const { data, error } = await window.supabaseClient.from("notas").select("*").order("created_at", { ascending:false });
    if(error){ console.error(error); return; }

    const lista = document.getElementById("listaNotas");
    lista.innerHTML = "";

    let totalMes = 0;
    const hoje = new Date();
    const mesAtual = hoje.getMonth();
    const anoAtual = hoje.getFullYear();

    data.forEach(nota => {
        let dataNota = nota.data ? new Date(nota.data+"T00:00:00") : new Date(nota.created_at);
        const mesNota = dataNota.getMonth();
        const anoNota = dataNota.getFullYear();
        if(mesNota===mesAtual && anoNota===anoAtual) totalMes += Number(nota.valor);

        const dataFormatada = dataNota.toLocaleDateString("pt-BR");

        const div = document.createElement("div");
        div.className = "nota";
        div.innerHTML = `
            <strong>Paciente: ${nota.paciente}</strong>
            <p>Médico: ${nota.medico}</p>
            <p>Data: ${dataFormatada}</p>
        `;
        div.onclick = () => mostrarDestaque(nota);
        lista.appendChild(div);
    });

    if(data.length>0) mostrarDestaque(data[0]);
}

// =============================
// MOSTRAR NOTA NO CARD
// =============================
function mostrarDestaque(nota){
    document.getElementById("pacienteDestaque").textContent = nota.paciente || "-";
    document.getElementById("cirurgiaDestaque").textContent = nota.procedimento || "-";
    document.getElementById("valorDestaque").textContent = Number(nota.valor).toFixed(2);
    document.getElementById("statusDestaque").textContent = nota.forma_pagamento || "-";
    document.getElementById("medicoDestaque").textContent = nota.medico || "-";

    let dataNota = nota.data ? new Date(nota.data+"T00:00:00") : new Date(nota.created_at);
    document.getElementById("dataDestaque").textContent = dataNota.toLocaleDateString("pt-BR");
}

// =============================
// INICIAR
// =============================
document.addEventListener("DOMContentLoaded", () => {
    carregarNotas();
});