// Financeiro JavaScript
let financeiroData = [];
let currentPeriod = 'hoje';

// Particle background setup
function setupParticles() {
  if (typeof tsParticles !== 'undefined') {
    tsParticles.load("particles", {
      particles: {
        number: { value: 80, density: { enable: true, value_area: 800 } },
        color: { value: "#ff6e7f" },
        shape: { type: "circle" },
        opacity: { value: 0.5, random: false, anim: { enable: false } },
        size: { value: 3, random: true, anim: { enable: false } },
        line_linked: {
          enable: true,
          distance: 150,
          color: "#ff6e7f",
          opacity: 0.4,
          width: 1
        },
        move: {
          enable: true,
          speed: 2,
          direction: "none",
          random: false,
          straight: false,
          out_mode: "out",
          bounce: false,
          attract: { enable: false }
        }
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: { enable: true, mode: "repulse" },
          onclick: { enable: true, mode: "push" },
          resize: true
        },
        modes: {
          repulse: { distance: 100, duration: 0.4 },
          push: { particles_nb: 4 }
        }
      },
      retina_detect: true
    });
  }
}

// Navigation setup
function setupNavigation() {
  const closeBtn = document.querySelector('.close');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      window.location.href = 'menu.html';
    });
  }
}

// Period selection
function setupPeriodSelection() {
  const periodBtns = document.querySelectorAll('.period-btn');
  
  periodBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      periodBtns.forEach(b => b.classList.remove('active'));
      
      // Add active class to clicked button
      btn.classList.add('active');
      
      // Get selected period
      currentPeriod = btn.dataset.period;
      
      // Update data for selected period
      updateFinanceiroData();
    });
  });
}

// Update financial data
function updateFinanceiroData() {
  // Show loading state
  showLoadingState();
  
  // Simulate API call
  setTimeout(() => {
    // Generate mock data based on period
    financeiroData = generateMockData(currentPeriod);
    
    // Update UI
    updateSummaryCards();
    updateChart();
    updateTransactionsList();
    
    // Hide loading state
    hideLoadingState();
  }, 1000);
}

// Generate mock data
function generateMockData(period) {
  const baseData = {
    hoje: {
      entradas: 25450,
      saidas: 8320,
      saldo: 17130,
      changeEntradas: 15.3,
      changeSaidas: 5.2,
      changeSaldo: 22.8,
      transactions: [
        { descricao: 'Consulta - João Silva', valor: 350, tipo: 'receita', data: '25/03/2025' },
        { descricao: 'Material Cirúrgico', valor: 1200, tipo: 'despesa', data: '25/03/2025' },
        { descricao: 'Cirurgia - Maria Santos', valor: 4200, tipo: 'receita', data: '25/03/2025' },
        { descricao: 'Aluguel Consultório', valor: 2500, tipo: 'despesa', data: '25/03/2025' },
        { descricao: 'Consulta - Pedro Costa', valor: 280, tipo: 'receita', data: '25/03/2025' }
      ]
    },
    semana: {
      entradas: 125800,
      saidas: 42100,
      saldo: 83700,
      changeEntradas: 18.5,
      changeSaidas: 8.2,
      changeSaldo: 28.3,
      transactions: generateWeekTransactions()
    },
    mes: {
      entradas: 485000,
      saidas: 168000,
      saldo: 317000,
      changeEntradas: 22.7,
      changeSaidas: 12.1,
      changeSaldo: 35.4,
      transactions: generateMonthTransactions()
    },
    ano: {
      entradas: 5820000,
      saidas: 2016000,
      saldo: 3804000,
      changeEntradas: 28.5,
      changeSaidas: 15.3,
      changeSaldo: 42.1,
      transactions: generateYearTransactions()
    }
  };
  
  return baseData[period] || baseData.hoje;
}

// Generate week transactions
function generateWeekTransactions() {
  const descriptions = ['Consulta', 'Cirurgia', 'Retorno', 'Material', 'Aluguel', 'Salários', 'Serviços'];
  const names = ['João Silva', 'Maria Santos', 'Pedro Costa', 'Ana Oliveira', 'Carlos Ferreira'];
  const transactions = [];
  
  for (let i = 0; i < 20; i++) {
    const isIncome = Math.random() > 0.4;
    transactions.push({
      descricao: `${descriptions[Math.floor(Math.random() * descriptions.length)]} - ${names[Math.floor(Math.random() * names.length)]}`,
      valor: Math.floor(Math.random() * 5000) + 200,
      tipo: isIncome ? 'receita' : 'despesa',
      data: `${19 + Math.floor(Math.random() * 7)}/03/2025`
    });
  }
  
  return transactions;
}

// Generate month transactions
function generateMonthTransactions() {
  const descriptions = ['Consulta', 'Cirurgia', 'Retorno', 'Material', 'Aluguel', 'Salários', 'Serviços', 'Equipamentos'];
  const names = ['João Silva', 'Maria Santos', 'Pedro Costa', 'Ana Oliveira', 'Carlos Ferreira', 'Luiza Mendes'];
  const transactions = [];
  
  for (let i = 0; i < 40; i++) {
    const isIncome = Math.random() > 0.35;
    transactions.push({
      descricao: `${descriptions[Math.floor(Math.random() * descriptions.length)]} - ${names[Math.floor(Math.random() * names.length)]}`,
      valor: Math.floor(Math.random() * 8000) + 150,
      tipo: isIncome ? 'receita' : 'despesa',
      data: `${Math.floor(Math.random() * 28) + 1}/03/2025`
    });
  }
  
  return transactions;
}

// Generate year transactions
function generateYearTransactions() {
  const descriptions = ['Consulta', 'Cirurgia', 'Retorno', 'Material', 'Aluguel', 'Salários', 'Serviços', 'Equipamentos', 'Impostos'];
  const names = ['João Silva', 'Maria Santos', 'Pedro Costa', 'Ana Oliveira', 'Carlos Ferreira', 'Luiza Mendes'];
  const transactions = [];
  
  for (let i = 0; i < 60; i++) {
    const isIncome = Math.random() > 0.35;
    const month = Math.floor(Math.random() * 12) + 1;
    const day = Math.floor(Math.random() * 28) + 1;
    transactions.push({
      descricao: `${descriptions[Math.floor(Math.random() * descriptions.length)]} - ${names[Math.floor(Math.random() * names.length)]}`,
      valor: Math.floor(Math.random() * 10000) + 100,
      tipo: isIncome ? 'receita' : 'despesa',
      data: `${day.toString().padStart(2, '0')}/${month.toString().padStart(2, '0')}/2024`
    });
  }
  
  return transactions;
}

// Update summary cards
function updateSummaryCards() {
  const cards = document.querySelectorAll('.summary-card');
  
  // Entradas
  cards[0].querySelector('.value').textContent = `R$ ${financeiroData.entradas.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
  cards[0].querySelector('.change').textContent = `${financeiroData.changeEntradas > 0 ? '+' : ''}${financeiroData.changeEntradas}%`;
  cards[0].querySelector('.change').className = `change ${financeiroData.changeEntradas > 0 ? 'positive' : 'negative'}`;
  
  // Saídas
  cards[1].querySelector('.value').textContent = `R$ ${financeiroData.saidas.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
  cards[1].querySelector('.change').textContent = `${financeiroData.changeSaidas > 0 ? '+' : ''}${financeiroData.changeSaidas}%`;
  cards[1].querySelector('.change').className = `change ${financeiroData.changeSaidas > 0 ? 'positive' : 'negative'}`;
  
  // Saldo
  cards[2].querySelector('.value').textContent = `R$ ${financeiroData.saldo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
  cards[2].querySelector('.change').textContent = `${financeiroData.changeSaldo > 0 ? '+' : ''}${financeiroData.changeSaldo}%`;
  cards[2].querySelector('.change').className = `change ${financeiroData.changeSaldo > 0 ? 'positive' : 'negative'}`;
}

// Update chart
function updateChart() {
  const activeTab = document.querySelector('.chart-tab.active');
  const chartType = activeTab.dataset.chart;
  const placeholder = document.querySelector('.chart-placeholder');
  
  const chartInfo = {
    entradas: { icon: 'fa-chart-line', title: 'Fluxo de Entradas', desc: 'Evolução das receitas do período' },
    saidas: { icon: 'fa-chart-bar', title: 'Fluxo de Saídas', desc: 'Evolução das despesas do período' },
    comparativo: { icon: 'fa-chart-pie', title: 'Comparativo Entradas vs Saídas', desc: 'Distribuição financeira do período' }
  };
  
  const info = chartInfo[chartType];
  placeholder.innerHTML = `
    <i class="fas ${info.icon}"></i>
    <p>${info.title}</p>
    <small>${info.desc}</small>
  `;
}

// Update transactions list
function updateTransactionsList() {
  const transactionsList = document.getElementById('transactions-list');
  const emptyState = document.getElementById('empty-transactions');
  
  if (financeiroData.transactions.length === 0) {
    transactionsList.style.display = 'none';
    emptyState.style.display = 'block';
    return;
  }
  
  transactionsList.style.display = 'flex';
  emptyState.style.display = 'none';
  
  transactionsList.innerHTML = financeiroData.transactions.map(transaction => `
    <li class="transaction-item ${transaction.tipo}">
      <div class="transaction-info">
        <h4>${transaction.descricao}</h4>
        <p>${transaction.tipo === 'receita' ? 'Receita' : 'Despesa'}</p>
      </div>
      <div class="transaction-value">
        <div class="amount ${transaction.tipo}">
          ${transaction.tipo === 'receita' ? '+' : '-'} R$ ${transaction.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        </div>
        <div class="date">${transaction.data}</div>
      </div>
    </li>
  `).join('');
}

// Chart tabs
function setupChartTabs() {
  const chartTabs = document.querySelectorAll('.chart-tab');
  
  chartTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active class from all tabs
      chartTabs.forEach(t => t.classList.remove('active'));
      
      // Add active class to clicked tab
      tab.classList.add('active');
      
      // Update chart
      updateChart();
    });
  });
}

// Filter transactions
function setupFilters() {
  const filterType = document.getElementById('filter-type');
  
  filterType.addEventListener('change', () => {
    const filterValue = filterType.value;
    
    // Filter the transactions array
    let filteredTransactions = financeiroData.transactions;
    
    if (filterValue !== 'todos') {
      filteredTransactions = financeiroData.transactions.filter(t => t.tipo === filterValue);
    }
    
    // Update the list
    updateFilteredTransactions(filteredTransactions);
  });
}

// Sort transactions
function setupSort() {
  const sortSelect = document.getElementById('sort-transactions');
  
  sortSelect.addEventListener('change', () => {
    const sortBy = sortSelect.value;
    
    // Sort the transactions array
    financeiroData.transactions.sort((a, b) => {
      switch (sortBy) {
        case 'data':
          return new Date(a.data.split('/').reverse().join('/')) - new Date(b.data.split('/').reverse().join('/'));
        case 'valor':
          return b.valor - a.valor;
        case 'descricao':
          return a.descricao.localeCompare(b.descricao);
        default:
          return 0;
      }
    });
    
    // Update the list
    updateTransactionsList();
  });
}

// Update filtered transactions
function updateFilteredTransactions(transactions) {
  const transactionsList = document.getElementById('transactions-list');
  const emptyState = document.getElementById('empty-transactions');
  
  if (transactions.length === 0) {
    transactionsList.style.display = 'none';
    emptyState.style.display = 'block';
    return;
  }
  
  transactionsList.style.display = 'flex';
  emptyState.style.display = 'none';
  
  transactionsList.innerHTML = transactions.map(transaction => `
    <li class="transaction-item ${transaction.tipo}">
      <div class="transaction-info">
        <h4>${transaction.descricao}</h4>
        <p>${transaction.tipo === 'receita' ? 'Receita' : 'Despesa'}</p>
      </div>
      <div class="transaction-value">
        <div class="amount ${transaction.tipo}">
          ${transaction.tipo === 'receita' ? '+' : '-'} R$ ${transaction.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        </div>
        <div class="date">${transaction.data}</div>
      </div>
    </li>
  `).join('');
}

// Refresh button
function setupRefreshButton() {
  const refreshBtn = document.getElementById('refresh-transactions');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      // Add rotation animation
      refreshBtn.style.transform = 'rotate(360deg)';
      refreshBtn.style.transition = 'transform 0.5s ease';
      
      // Refresh the data
      updateFinanceiroData();
      
      // Reset animation
      setTimeout(() => {
        refreshBtn.style.transform = '';
        refreshBtn.style.transition = '';
      }, 500);
    });
  }
}

// Action buttons (Receita/Despesa)
function setupActionButtons() {
  const incomeBtn = document.querySelector('.action-btn.income');
  const expenseBtn = document.querySelector('.action-btn.expense');
  
  if (incomeBtn) {
    incomeBtn.addEventListener('click', () => {
      // Add click animation
      incomeBtn.style.transform = 'scale(0.95)';
      setTimeout(() => {
        incomeBtn.style.transform = 'scale(1)';
      }, 120);
      
      // Simulate adding income
      alert('Funcionalidade de adicionar receita será implementada aqui');
    });
  }
  
  if (expenseBtn) {
    expenseBtn.addEventListener('click', () => {
      // Add click animation
      expenseBtn.style.transform = 'scale(0.95)';
      setTimeout(() => {
        expenseBtn.style.transform = 'scale(1)';
      }, 120);
      
      // Simulate adding expense
      alert('Funcionalidade de adicionar despesa será implementada aqui');
    });
  }
}

// Loading states
function showLoadingState() {
  // Add loading animation to summary cards
  document.querySelectorAll('.summary-card .value').forEach(el => {
    el.textContent = '...';
    el.style.opacity = '0.5';
  });
  
  // Show loading in chart
  const placeholder = document.querySelector('.chart-placeholder');
  placeholder.innerHTML = `
    <i class="fas fa-spinner fa-spin"></i>
    <p>Carregando dados...</p>
  `;
  
  // Clear transactions list
  document.getElementById('transactions-list').innerHTML = '';
  document.getElementById('empty-transactions').style.display = 'none';
}

function hideLoadingState() {
  // Remove loading animation
  document.querySelectorAll('.summary-card .value').forEach(el => {
    el.style.opacity = '1';
  });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  setupParticles();
  setupNavigation();
  setupPeriodSelection();
  setupChartTabs();
  setupFilters();
  setupSort();
  setupRefreshButton();
  setupActionButtons();
  
  // Load initial data
  updateFinanceiroData();
});
