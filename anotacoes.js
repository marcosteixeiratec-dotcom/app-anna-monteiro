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

// Data storage for annotations
let anotacoes = JSON.parse(localStorage.getItem('anotacoes')) || [];
let currentFilter = 'todas';
let currentSort = 'recentes';

// Setup form validation and submission
function setupForm() {
  const form = document.getElementById('anotacao-form');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const dados = {
      id: Date.now(),
      titulo: document.getElementById("titulo").value,
      categoria: document.getElementById("categoria").value,
      conteudo: document.getElementById("conteudo").value,
      dataLembrete: document.getElementById("data-lembrete").value,
      prioridade: document.getElementById("prioridade").value,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // Validate required fields
    if (!dados.titulo.trim()) {
      alert("Por favor, preencha o título da anotação.");
      return;
    }

    if (!dados.categoria) {
      alert("Por favor, selecione uma categoria.");
      return;
    }

    if (!dados.conteudo.trim()) {
      alert("Por favor, preencha o conteúdo da anotação.");
      return;
    }

    console.log("Dados:", dados);

    // Add click animation to submit button
    const submitBtn = form.querySelector('.salvar');
    submitBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
      submitBtn.style.transform = 'scale(1)';
    }, 120);

    // Save annotation
    anotacoes.push(dados);
    localStorage.setItem('anotacoes', JSON.stringify(anotacoes));

    // Update list
    renderAnotacoes();

    // Show success message
    alert("Anotação salva com sucesso!");

    // Clear form
    form.reset();
    document.getElementById('prioridade').value = 'media';
  });

  // Real-time validation feedback
  const inputs = form.querySelectorAll('input, select, textarea');
  inputs.forEach(input => {
    input.addEventListener('input', () => {
      if (input.value.trim()) {
        input.style.borderColor = 'rgba(255, 255, 255, 0.2)';
      }
    });
  });
}

// Setup search functionality
function setupSearch() {
  const searchInput = document.getElementById('search-input');
  const clearBtn = document.getElementById('clear-search');

  searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    filterAndRenderAnotacoes(searchTerm);
  });

  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    filterAndRenderAnotacoes('');
  });
}

// Setup filter tabs
function setupFilters() {
  const filterTabs = document.querySelectorAll('.filter-tab');
  
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active class from all tabs
      filterTabs.forEach(t => t.classList.remove('active'));
      // Add active class to clicked tab
      tab.classList.add('active');
      
      currentFilter = tab.dataset.filter;
      filterAndRenderAnotacoes(document.getElementById('search-input').value);
    });
  });
}

// Setup sort functionality
function setupSort() {
  const sortSelect = document.getElementById('sort-select');
  
  sortSelect.addEventListener('change', (e) => {
    currentSort = e.target.value;
    filterAndRenderAnotacoes(document.getElementById('search-input').value);
  });
}

// Filter and render annotations
function filterAndRenderAnotacoes(searchTerm = '') {
  let filtered = [...anotacoes];

  // Filter by category
  if (currentFilter !== 'todas') {
    filtered = filtered.filter(anotacao => anotacao.categoria === currentFilter);
  }

  // Filter by search term
  if (searchTerm) {
    filtered = filtered.filter(anotacao => 
      anotacao.titulo.toLowerCase().includes(searchTerm) ||
      anotacao.conteudo.toLowerCase().includes(searchTerm) ||
      anotacao.categoria.toLowerCase().includes(searchTerm)
    );
  }

  // Sort annotations
  filtered = sortAnotacoes(filtered);

  renderAnotacoes(filtered);
}

// Sort annotations
function sortAnotacoes(anotacoesArray) {
  switch (currentSort) {
    case 'recentes':
      return anotacoesArray.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    case 'antigas':
      return anotacoesArray.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    case 'prioridade':
      const priorityOrder = { alta: 3, media: 2, baixa: 1 };
      return anotacoesArray.sort((a, b) => priorityOrder[b.prioridade] - priorityOrder[a.prioridade]);
    case 'titulo':
      return anotacoesArray.sort((a, b) => a.titulo.localeCompare(b.titulo));
    default:
      return anotacoesArray;
  }
}

// Render annotations list
function renderAnotacoes(anotacoesArray = null) {
  const list = document.getElementById('anotacoes-list');
  const emptyState = document.getElementById('empty-state');
  const anotacoesToRender = anotacoesArray || anotacoes;
  
  if (anotacoesToRender.length === 0) {
    list.innerHTML = '';
    emptyState.style.display = 'block';
    return;
  }

  emptyState.style.display = 'none';

  list.innerHTML = anotacoesToRender.map(anotacao => {
    const date = new Date(anotacao.createdAt);
    const formattedDate = date.toLocaleDateString('pt-BR');
    const categoryClass = `category-${anotacao.categoria}`;
    const priorityClass = `priority-${anotacao.prioridade}`;
    
    let reminderHtml = '';
    if (anotacao.dataLembrete) {
      const reminderDate = new Date(anotacao.dataLembrete);
      const formattedReminder = reminderDate.toLocaleDateString('pt-BR');
      reminderHtml = `
        <div class="note-reminder">
          <i class="fas fa-bell"></i>
          <span>Lembrete: ${formattedReminder}</span>
        </div>
      `;
    }
    
    return `
      <li class="note-item" data-id="${anotacao.id}">
        <div class="note-header">
          <div class="note-title">${escapeHtml(anotacao.titulo)}</div>
          <div class="note-actions">
            <button class="note-action-btn edit" onclick="editAnotacao(${anotacao.id})" aria-label="Editar">
              <i class="fas fa-edit"></i>
            </button>
            <button class="note-action-btn delete" onclick="deleteAnotacao(${anotacao.id})" aria-label="Excluir">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
        <div class="note-meta">
          <span class="note-category ${categoryClass}">${anotacao.categoria}</span>
          <span class="note-priority ${priorityClass}">${anotacao.prioridade}</span>
          <span class="note-date">${formattedDate}</span>
        </div>
        <div class="note-content">${escapeHtml(anotacao.conteudo)}</div>
        ${reminderHtml}
      </li>
    `;
  }).join('');
}

// Edit annotation
function editAnotacao(id) {
  const anotacao = anotacoes.find(a => a.id === id);
  if (!anotacao) return;

  // Fill form with annotation data
  document.getElementById('titulo').value = anotacao.titulo;
  document.getElementById('categoria').value = anotacao.categoria;
  document.getElementById('conteudo').value = anotacao.conteudo;
  document.getElementById('data-lembrete').value = anotacao.dataLembrete || '';
  document.getElementById('prioridade').value = anotacao.prioridade;

  // Remove the annotation from array (will be re-added when saved)
  anotacoes = anotacoes.filter(a => a.id !== id);
  localStorage.setItem('anotacoes', JSON.stringify(anotacoes));

  // Update list
  renderAnotacoes();

  // Scroll to form
  document.getElementById('anotacao-form').scrollIntoView({ behavior: 'smooth' });

  // Focus on title field
  document.getElementById('titulo').focus();
}

// Delete annotation
function deleteAnotacao(id) {
  if (confirm('Tem certeza que deseja excluir esta anotação?')) {
    anotacoes = anotacoes.filter(a => a.id !== id);
    localStorage.setItem('anotacoes', JSON.stringify(anotacoes));
    renderAnotacoes();
  }
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Setup periodic refresh to update list if data changes elsewhere
function setupAutoRefresh() {
  setInterval(() => {
    const currentAnotacoes = JSON.parse(localStorage.getItem('anotacoes')) || [];
    if (JSON.stringify(currentAnotacoes) !== JSON.stringify(anotacoes)) {
      anotacoes = currentAnotacoes;
      filterAndRenderAnotacoes(document.getElementById('search-input').value);
    }
  }, 5000); // Check every 5 seconds
}

// Check for reminders
function checkReminders() {
  const now = new Date();
  const today = now.toISOString().split('T')[0];
  
  anotacoes.forEach(anotacao => {
    if (anotacao.dataLembrete === today) {
      // Show reminder notification
      console.log(`Lembrete: ${anotacao.titulo}`);
      // In a real app, you could show a browser notification here
    }
  });
}

// Setup refresh button
function setupRefreshButton() {
  const refreshBtn = document.getElementById('refresh-list');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      // Add rotation animation
      refreshBtn.style.transform = 'rotate(360deg)';
      refreshBtn.style.transition = 'transform 0.5s ease';
      
      // Refresh the list
      const currentAnotacoes = JSON.parse(localStorage.getItem('anotacoes')) || [];
      anotacoes = currentAnotacoes;
      filterAndRenderAnotacoes(document.getElementById('search-input').value);
      
      // Reset animation
      setTimeout(() => {
        refreshBtn.style.transform = '';
        refreshBtn.style.transition = '';
      }, 500);
    });
  }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  setupParticles();
  setupNavigation();
  setupForm();
  setupSearch();
  setupFilters();
  setupSort();
  setupRefreshButton();
  renderAnotacoes();
  setupAutoRefresh();
  checkReminders();
});
