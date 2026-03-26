// Initialize particles background
function setupParticles() {
  tsParticles.load("particles", {
    particles: {
      number: { value: 40 },
      color: { value: "#ffffff" },
      opacity: { value: 0.2 },
      size: { value: 2 },
      move: { enable: true, speed: 0.4 },
      links: {
        enable: true,
        distance: 120,
        opacity: 0.1
      }
    }
  });
}

// Setup navigation
function setupNavigation() {
  const closeBtn = document.querySelector('.close');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      window.location.href = 'menu.html';
    });
  }
}

// Data storage for surgeries
let surgeries = JSON.parse(localStorage.getItem('surgeries')) || [];

// Setup form validation and submission
function setupForm() {
  const form = document.getElementById('marcacao-form');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const dados = {
      id: Date.now(),
      nome: document.getElementById("nome").value,
      procedimento: document.getElementById("procedimento").value,
      hospital: document.getElementById("hospital").value,
      data: document.getElementById("data").value,
      horario: document.getElementById("horario").value,
      status: document.getElementById("status").value,
      createdAt: new Date().toISOString()
    };

    // Validate required fields
    if (!dados.nome.trim()) {
      alert("Por favor, preencha o nome do paciente.");
      return;
    }

    if (!dados.procedimento.trim()) {
      alert("Por favor, preencha o procedimento.");
      return;
    }

    if (!dados.hospital.trim()) {
      alert("Por favor, preencha o hospital/clínica.");
      return;
    }

    if (!dados.data) {
      alert("Por favor, selecione uma data.");
      return;
    }

    if (!dados.horario) {
      alert("Por favor, selecione um horário.");
      return;
    }

    if (!dados.status) {
      alert("Por favor, selecione o status.");
      return;
    }

    // Validate date is not in the past
    const selectedDate = new Date(dados.data + ' ' + dados.horario);
    const now = new Date();
    if (selectedDate < now) {
      alert("A data e horário não podem ser anteriores ao momento atual.");
      return;
    }

    console.log("Dados:", dados);

    // Add click animation to submit button
    const submitBtn = form.querySelector('.btn-primary');
    submitBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
      submitBtn.style.transform = 'scale(1)';
    }, 120);

    // Save surgery
    surgeries.push(dados);
    localStorage.setItem('surgeries', JSON.stringify(surgeries));

    // Update list
    renderSurgeries();

    // Show success message
    alert("Cirurgia marcada com sucesso!");

    // Clear form
    form.reset();
  });

  // Real-time validation feedback
  const inputs = form.querySelectorAll('input, select');
  inputs.forEach(input => {
    input.addEventListener('input', () => {
      if (input.value.trim()) {
        input.style.borderColor = 'rgba(255, 255, 255, 0.2)';
      }
    });
  });
}

// Render surgeries list
function renderSurgeries() {
  const list = document.getElementById('agendamentos');
  
  if (surgeries.length === 0) {
    list.innerHTML = '<li class="empty-list">Nenhuma cirurgia agendada ainda.</li>';
    return;
  }

  // Sort surgeries by date and time
  const sortedSurgeries = [...surgeries].sort((a, b) => {
    const dateA = new Date(a.data + ' ' + a.horario);
    const dateB = new Date(b.data + ' ' + b.horario);
    return dateA - dateB;
  });

  list.innerHTML = sortedSurgeries.map(surgery => {
    const date = new Date(surgery.data);
    const formattedDate = date.toLocaleDateString('pt-BR');
    const statusClass = `status-${surgery.status}`;
    
    return `
      <li>
        <div class="list-item-header">
          <span class="list-item-title">${surgery.nome}</span>
          <span class="list-item-status ${statusClass}">${surgery.status}</span>
        </div>
        <div class="list-item-details">
          <span><i class="fas fa-procedures"></i> ${surgery.procedimento}</span>
          <span><i class="fas fa-hospital"></i> ${surgery.hospital}</span>
          <span><i class="fas fa-calendar"></i> ${formattedDate} às ${surgery.horario}</span>
        </div>
      </li>
    `;
  }).join('');
}

// Delete surgery (optional - for future implementation)
function deleteSurgery(id) {
  if (confirm('Tem certeza que deseja excluir esta cirurgia?')) {
    surgeries = surgeries.filter(s => s.id !== id);
    localStorage.setItem('surgeries', JSON.stringify(surgeries));
    renderSurgeries();
  }
}

// Setup periodic refresh to update list if data changes elsewhere
function setupAutoRefresh() {
  setInterval(() => {
    const currentSurgeries = JSON.parse(localStorage.getItem('surgeries')) || [];
    if (JSON.stringify(currentSurgeries) !== JSON.stringify(surgeries)) {
      surgeries = currentSurgeries;
      renderSurgeries();
    }
  }, 5000); // Check every 5 seconds
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  setupParticles();
  setupNavigation();
  setupForm();
  renderSurgeries();
  setupAutoRefresh();
});
