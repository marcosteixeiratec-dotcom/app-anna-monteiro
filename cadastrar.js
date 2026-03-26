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

// Setup form validation and submission
function setupForm() {
  const form = document.getElementById('form');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const dados = {
      nome: document.getElementById("nome").value,
      cpf: document.getElementById("cpf").value,
      valor: document.getElementById("valor").value,
      data: document.getElementById("data").value,
      cirurgiao: document.getElementById("cirurgiao").value,
      hospital: document.getElementById("hospital").value,
      procedimento: document.getElementById("procedimento").value,
      status: document.querySelector('input[name="status"]:checked')?.value,
      anotacoes: document.getElementById("anotacoes").value
    };

    // Validate required fields
    if (!dados.nome.trim() || !dados.cpf.trim()) {
      alert("Por favor, preencha os campos obrigatórios (Nome e CPF).");
      return;
    }

    // Validate CPF format (basic)
    const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
    if (!cpfRegex.test(dados.cpf)) {
      alert("Por favor, insira um CPF válido no formato 000.000.000-00.");
      return;
    }

    // Validate date
    if (!dados.data) {
      alert("Por favor, selecione uma data.");
      return;
    }

    // Validate value
    if (!dados.valor || parseFloat(dados.valor) <= 0) {
      alert("Por favor, insira um valor válido maior que zero.");
      return;
    }

    // Validate status
    if (!dados.status) {
      alert("Por favor, selecione o status de pagamento.");
      return;
    }

    console.log("Dados:", dados);

    // Add click animation to submit button
    const submitBtn = form.querySelector('.salvar');
    submitBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
      submitBtn.style.transform = 'scale(1)';
    }, 120);

    // In a real app, this would save to database
    alert("Nota cadastrada com sucesso!");

    // Optionally clear form after successful submission
    // form.reset();
  });

  // Real-time validation feedback
  const inputs = form.querySelectorAll('input, textarea');
  inputs.forEach(input => {
    input.addEventListener('input', () => {
      if (input.value.trim()) {
        input.style.borderColor = 'rgba(255, 255, 255, 0.2)';
      }
    });
  });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  setupParticles();
  setupNavigation();
  setupForm();
});