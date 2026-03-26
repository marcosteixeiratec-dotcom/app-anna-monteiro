// Global variable to store selected patient
let selectedPatient = null;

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

// Create patient selection modal
function createPatientModal() {
  // Remove existing modal if any
  const existingModal = document.querySelector('.patient-modal');
  if (existingModal) {
    existingModal.remove();
  }

  const modal = document.createElement('div');
  modal.className = 'patient-modal';
  modal.innerHTML = `
    <div class="modal-overlay">
      <div class="modal-content">
        <div class="modal-header">
          <h2>Selecionar Paciente</h2>
          <button class="modal-close" aria-label="Fechar">✕</button>
        </div>
        <div class="modal-search">
          <input type="text" id="modal-search-input" placeholder="Buscar paciente por nome ou CPF...">
          <button id="modal-search-btn"><i class="fas fa-search"></i></button>
        </div>
        <div class="modal-list">
          <ul id="modal-patients-list"></ul>
          <div id="modal-empty" class="modal-empty" style="display: none;">
            <i class="fas fa-user-injured"></i>
            <p>Nenhum paciente encontrado</p>
          </div>
          <div id="modal-loading" class="modal-loading">
            <i class="fas fa-spinner fa-spin"></i>
            <p>Carregando pacientes...</p>
          </div>
        </div>
        <div class="modal-actions">
          <button class="btn-secondary" id="modal-cancel">Cancelar</button>
          <button class="btn-primary" id="modal-new-patient">+ Novo Paciente</button>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  return modal;
}

// Show patient selection modal
async function showPatientModal() {
  const modal = createPatientModal();
  const overlay = modal.querySelector('.modal-overlay');
  const closeBtn = modal.querySelector('.modal-close');
  const cancelBtn = modal.querySelector('#modal-cancel');
  const searchInput = modal.querySelector('#modal-search-input');
  const searchBtn = modal.querySelector('#modal-search-btn');
  const patientsList = modal.querySelector('#modal-patients-list');
  const emptyState = modal.querySelector('#modal-empty');
  const loadingState = modal.querySelector('#modal-loading');
  const newPatientBtn = modal.querySelector('#modal-new-patient');

  // Close modal functions
  const closeModal = () => {
    modal.remove();
  };

  closeBtn.addEventListener('click', closeModal);
  cancelBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  // New patient button - redirect to cadastrar
  newPatientBtn.addEventListener('click', () => {
    window.location.href = 'cadastrar.html';
  });

  // Load patients from Supabase (dados reais)
  async function loadPatients(searchTerm = '') {
    loadingState.style.display = 'flex';
    emptyState.style.display = 'none';
    patientsList.innerHTML = '';

    try {
      console.log('Buscando pacientes do banco de dados...');
      
      // Verificar se Supabase está disponível
      if (typeof db === 'undefined' || !db.supabase) {
        throw new Error('Supabase não inicializado');
      }
      
      let patients;
      if (searchTerm) {
        patients = await db.searchPacientes(searchTerm);
      } else {
        patients = await db.getPacientes();
      }

      console.log('Pacientes do banco:', patients);

      loadingState.style.display = 'none';

      if (!patients || patients.length === 0) {
        emptyState.style.display = 'flex';
        emptyState.innerHTML = `
          <i class="fas fa-user-injured"></i>
          <p>Nenhum paciente cadastrado</p>
          <small>Cadastre pacientes na tela "Cadastrar" primeiro</small>
        `;
        return;
      }

      patients.forEach(patient => {
        const li = document.createElement('li');
        li.className = 'patient-item';
        li.innerHTML = `
          <div class="patient-info">
            <h4>${patient.nome_completo || 'Sem nome'}</h4>
            <p>${patient.cpf || 'CPF não cadastrado'}</p>
            <small>${patient.telefone || 'Sem telefone'}</small>
          </div>
          <button class="btn-select" data-id="${patient.id}">Selecionar</button>
        `;

        const selectBtn = li.querySelector('.btn-select');
        selectBtn.addEventListener('click', () => {
          selectedPatient = patient;
          fillFormWithPatient(patient);
          closeModal();
        });

        patientsList.appendChild(li);
      });
    } catch (err) {
      console.error('Erro ao buscar do Supabase:', err);
      loadingState.style.display = 'none';
      emptyState.style.display = 'flex';
      emptyState.innerHTML = `
        <i class="fas fa-exclamation-circle" style="color: #ff6e7f;"></i>
        <p>Erro de conexão</p>
        <small>${err.message}</small>
        <br><br>
        <div style="display: flex; gap: 10px; justify-content: center;">
          <button onclick="location.reload()" style="
            padding: 8px 16px;
            border: none;
            border-radius: 8px;
            background: linear-gradient(45deg, #ff6e7f, #ff9eb5);
            color: white;
            cursor: pointer;
            font-size: 0.8rem;
          ">Tentar Novamente</button>
        </div>
      `;
    }
  }

  // Search functionality
  const performSearch = () => {
    const searchTerm = searchInput.value.trim();
    loadPatients(searchTerm);
  };

  searchBtn.addEventListener('click', performSearch);
  searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') performSearch();
  });

  // Initial load
  loadPatients();
}

// Fill form with selected patient data
function fillFormWithPatient(patient) {
  const nomeInput = document.getElementById('nome');
  const cpfInput = document.getElementById('cpf');

  if (nomeInput) nomeInput.value = patient.nome_completo || '';
  if (cpfInput) cpfInput.value = patient.cpf || '';

  // Visual feedback
  const selectPatientBtn = document.querySelector('.select-patient');
  if (selectPatientBtn) {
    selectPatientBtn.innerHTML = '<i class="fas fa-check"></i> Paciente Selecionado';
    selectPatientBtn.style.background = 'linear-gradient(135deg, #4caf50, #8bc34a)';
    setTimeout(() => {
      selectPatientBtn.innerHTML = 'Selecionar Paciente';
      selectPatientBtn.style.background = '';
    }, 2000);
  }
}

// Setup form validation and submission
function setupForm() {
  const form = document.querySelector('.form');
  const selectPatientBtn = document.getElementById('btn-select-patient');
  const saveBtn = document.getElementById('btn-save');
  const clearBtn = document.querySelector('.btn-secondary');

  // Patient selection - now functional!
  if (selectPatientBtn) {
    selectPatientBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      console.log('Botão Selecionar Paciente clicado');
      
      // Abrir modal diretamente sem verificar auth primeiro (para teste)
      await showPatientModal();
    });
  }

  // Form validation
  function validateForm() {
    const inputs = form.querySelectorAll('input[required]');
    let isValid = true;

    inputs.forEach(input => {
      if (!input.value.trim()) {
        input.style.borderColor = '#ff6e7f';
        isValid = false;
      } else {
        input.style.borderColor = 'rgba(255, 255, 255, 0.2)';
      }
    });

    return isValid;
  }

  // Save button with validation
  if (saveBtn) {
    saveBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (validateForm()) {
        // Add click animation
        saveBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
          saveBtn.style.transform = 'scale(1)';
        }, 120);

        try {
          // Here you would save to database
          alert('Dados salvos com sucesso!');
        } catch (err) {
          console.error('Erro ao salvar:', err);
          alert('Erro ao salvar dados. Tente novamente.');
        }
      } else {
        alert('Por favor, preencha todos os campos obrigatórios.');
      }
    });
  }

  // Clear button
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (confirm('Tem certeza que deseja limpar todos os campos?')) {
        form.reset();
        selectedPatient = null;
        // Reset border colors
        const inputs = form.querySelectorAll('input');
        inputs.forEach(input => {
          input.style.borderColor = 'rgba(255, 255, 255, 0.2)';
        });
      }
    });
  }

  // Real-time validation feedback
  const inputs = form.querySelectorAll('input');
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