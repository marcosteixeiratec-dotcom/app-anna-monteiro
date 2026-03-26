// Relatórios JavaScript
let relatoriosData = [];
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
  const customPeriod = document.getElementById('custom-period');
  
  periodBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      periodBtns.forEach(b => b.classList.remove('active'));
      
      // Add active class to clicked button
      btn.classList.add('active');
      
      // Get selected period
      currentPeriod = btn.dataset.period;
      
      // Show/hide custom period inputs
      if (currentPeriod === 'personalizado') {
        customPeriod.style.display = 'block';
      } else {
        customPeriod.style.display = 'none';
      }
      
      // Generate report for selected period
      generateReport();
    });
  });
}

// Generate report
function generateReport() {
  // Show loading state
  showLoadingState();
  
  // Simulate API call
  setTimeout(() => {
    // Generate mock data based on period
    relatoriosData = generateMockData(currentPeriod);
    
    // Update UI
    updateSummaryCards();
    updateChart();
    updateDetailsList();
    
    // Hide loading state
    hideLoadingState();
  }, 1000);
}

// Generate mock data
function generateMockData(period) {
  const baseData = {
    hoje: {
      totalFaturado: 15450,
      cirurgias: 23,
      pacientes: 18,
      horas: 156,
      changeFaturado: 12.5,
      changeCirurgias: 8.2,
      changePacientes: -3.1,
      changeHoras: 5.7,
      details: [
        { paciente: 'João Silva', procedimento: 'Artroscopia de Joelho', valor: 3500, data: '25/03/2025' },
        { paciente: 'Maria Santos', procedimento: 'Cirurgia de Ombro', valor: 4200, data: '25/03/2025' },
        { paciente: 'Pedro Costa', procedimento: 'Reconstrução de LCA', valor: 5800, data: '25/03/2025' },
        { paciente: 'Ana Oliveira', procedimento: 'Meniscopatia', valor: 1950, data: '25/03/2025' }
      ]
    },
    semana: {
      totalFaturado: 78200,
      cirurgias: 45,
      pacientes: 38,
      horas: 320,
      changeFaturado: 15.3,
      changeCirurgias: 12.1,
      changePacientes: 5.2,
      changeHoras: 8.9,
      details: generateWeekDetails()
    },
    mes: {
      totalFaturado: 312500,
      cirurgias: 186,
      pacientes: 152,
      horas: 1280,
      changeFaturado: 22.7,
      changeCirurgias: 18.4,
      changePacientes: 12.3,
      changeHoras: 15.6,
      details: generateMonthDetails()
    },
    ano: {
      totalFaturado: 3750000,
      cirurgias: 2232,
      pacientes: 1824,
      horas: 15360,
      changeFaturado: 28.5,
      changeCirurgias: 24.1,
      changePacientes: 19.7,
      changeHoras: 21.3,
      details: generateYearDetails()
    }
  };
  
  return baseData[period] || baseData.hoje;
}

// Generate week details
function generateWeekDetails() {
  const procedures = ['Artroscopia de Joelho', 'Cirurgia de Ombro', 'Reconstrução de LCA', 'Meniscopatia', 'Cirurgia de Quadril'];
  const patients = ['João Silva', 'Maria Santos', 'Pedro Costa', 'Ana Oliveira', 'Carlos Ferreira', 'Luiza Mendes'];
  const details = [];
  
  for (let i = 0; i < 15; i++) {
    details.push({
      paciente: patients[Math.floor(Math.random() * patients.length)],
      procedimento: procedures[Math.floor(Math.random() * procedures.length)],
      valor: Math.floor(Math.random() * 6000) + 1500,
      data: `${19 + i}/03/2025`
    });
  }
  
  return details;
}

// Generate month details
function generateMonthDetails() {
  const procedures = ['Artroscopia de Joelho', 'Cirurgia de Ombro', 'Reconstrução de LCA', 'Meniscopatia', 'Cirurgia de Quadril'];
  const patients = ['João Silva', 'Maria Santos', 'Pedro Costa', 'Ana Oliveira', 'Carlos Ferreira', 'Luiza Mendes'];
  const details = [];
  
  for (let i = 0; i < 30; i++) {
    details.push({
      paciente: patients[Math.floor(Math.random() * patients.length)],
      procedimento: procedures[Math.floor(Math.random() * procedures.length)],
      valor: Math.floor(Math.random() * 6000) + 1500,
      data: `${i + 1}/03/2025`
    });
  }
  
  return details;
}

// Generate year details
function generateYearDetails() {
  const procedures = ['Artroscopia de Joelho', 'Cirurgia de Ombro', 'Reconstrução de LCA', 'Meniscopatia', 'Cirurgia de Quadril'];
  const patients = ['João Silva', 'Maria Santos', 'Pedro Costa', 'Ana Oliveira', 'Carlos Ferreira', 'Luiza Mendes'];
  const details = [];
  
  for (let i = 0; i < 50; i++) {
    const month = Math.floor(Math.random() * 12) + 1;
    const day = Math.floor(Math.random() * 28) + 1;
    details.push({
      paciente: patients[Math.floor(Math.random() * patients.length)],
      procedimento: procedures[Math.floor(Math.random() * procedures.length)],
      valor: Math.floor(Math.random() * 6000) + 1500,
      data: `${day.toString().padStart(2, '0')}/${month.toString().padStart(2, '0')}/2024`
    });
  }
  
  return details;
}

// Update summary cards
function updateSummaryCards() {
  const cards = document.querySelectorAll('.summary-card');
  
  cards[0].querySelector('.value').textContent = `R$ ${relatoriosData.totalFaturado.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
  cards[0].querySelector('.change').textContent = `${relatoriosData.changeFaturado > 0 ? '+' : ''}${relatoriosData.changeFaturado}%`;
  cards[0].querySelector('.change').className = `change ${relatoriosData.changeFaturado > 0 ? 'positive' : 'negative'}`;
  
  cards[1].querySelector('.value').textContent = relatoriosData.cirurgias;
  cards[1].querySelector('.change').textContent = `${relatoriosData.changeCirurgias > 0 ? '+' : ''}${relatoriosData.changeCirurgias}%`;
  cards[1].querySelector('.change').className = `change ${relatoriosData.changeCirurgias > 0 ? 'positive' : 'negative'}`;
  
  cards[2].querySelector('.value').textContent = relatoriosData.pacientes;
  cards[2].querySelector('.change').textContent = `${relatoriosData.changePacientes > 0 ? '+' : ''}${relatoriosData.changePacientes}%`;
  cards[2].querySelector('.change').className = `change ${relatoriosData.changePacientes > 0 ? 'positive' : 'negative'}`;
  
  cards[3].querySelector('.value').textContent = `${relatoriosData.horas}h`;
  cards[3].querySelector('.change').textContent = `${relatoriosData.changeHoras > 0 ? '+' : ''}${relatoriosData.changeHoras}%`;
  cards[3].querySelector('.change').className = `change ${relatoriosData.changeHoras > 0 ? 'positive' : 'negative'}`;
}

// Update chart
function updateChart() {
  const activeTab = document.querySelector('.chart-tab.active');
  const chartType = activeTab.dataset.chart;
  const placeholder = document.querySelector('.chart-placeholder');
  
  const chartInfo = {
    faturamento: { icon: 'fa-chart-line', title: 'Gráfico de Faturamento', desc: 'Evolução do faturamento no período' },
    cirurgias: { icon: 'fa-chart-bar', title: 'Gráfico de Cirurgias', desc: 'Quantidade de cirurgias realizadas' },
    pacientes: { icon: 'fa-chart-pie', title: 'Gráfico de Pacientes', desc: 'Distribuição de pacientes por tipo' }
  };
  
  const info = chartInfo[chartType];
  placeholder.innerHTML = `
    <i class="fas ${info.icon}"></i>
    <p>${info.title}</p>
    <small>${info.desc}</small>
  `;
}

// Update details list
function updateDetailsList() {
  const detailsList = document.getElementById('details-list');
  const emptyState = document.getElementById('empty-details');
  
  if (relatoriosData.details.length === 0) {
    detailsList.style.display = 'none';
    emptyState.style.display = 'block';
    return;
  }
  
  detailsList.style.display = 'flex';
  emptyState.style.display = 'none';
  
  detailsList.innerHTML = relatoriosData.details.map(detail => `
    <li class="detail-item">
      <div class="detail-info">
        <h4>${detail.paciente}</h4>
        <p>${detail.procedimento}</p>
      </div>
      <div class="detail-value">
        <div class="amount">R$ ${detail.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
        <div class="date">${detail.data}</div>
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

// Sort details
function setupSort() {
  const sortSelect = document.getElementById('sort-details');
  
  sortSelect.addEventListener('change', () => {
    const sortBy = sortSelect.value;
    
    // Sort the details array
    relatoriosData.details.sort((a, b) => {
      switch (sortBy) {
        case 'data':
          return new Date(a.data.split('/').reverse().join('/')) - new Date(b.data.split('/').reverse().join('/'));
        case 'valor':
          return b.valor - a.valor;
        case 'paciente':
          return a.paciente.localeCompare(b.paciente);
        case 'procedimento':
          return a.procedimento.localeCompare(b.procedimento);
        default:
          return 0;
      }
    });
    
    // Update the list
    updateDetailsList();
  });
}

// Refresh button
function setupRefreshButton() {
  const refreshBtn = document.getElementById('refresh-details');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      // Add rotation animation
      refreshBtn.style.transform = 'rotate(360deg)';
      refreshBtn.style.transition = 'transform 0.5s ease';
      
      // Refresh the data
      generateReport();
      
      // Reset animation
      setTimeout(() => {
        refreshBtn.style.transform = '';
        refreshBtn.style.transition = '';
      }, 500);
    });
  }
}

// Export functionality
function setupExport() {
  const exportBtn = document.querySelector('.export-btn');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      // Add click animation
      exportBtn.style.transform = 'scale(0.95)';
      setTimeout(() => {
        exportBtn.style.transform = 'scale(1)';
      }, 120);
      
      // Generate CSV content
      const csvContent = generateCSV();
      
      // Create download link
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `relatorio-${currentPeriod}-${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
    });
  }
}

// Generate CSV content
function generateCSV() {
  const headers = ['Paciente', 'Procedimento', 'Valor', 'Data'];
  const rows = relatoriosData.details.map(detail => [
    detail.paciente,
    detail.procedimento,
    detail.valor,
    detail.data
  ]);
  
  // Add summary row
  rows.push(['', 'TOTAL', relatoriosData.totalFaturado, '']);
  
  // Convert to CSV
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n');
  
  return csvContent;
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
  
  // Clear details list
  document.getElementById('details-list').innerHTML = '';
  document.getElementById('empty-details').style.display = 'none';
}

function hideLoadingState() {
  // Remove loading animation
  document.querySelectorAll('.summary-card .value').forEach(el => {
    el.style.opacity = '1';
  });
}

// Generate report button
function setupGenerateButton() {
  const generateBtn = document.querySelector('.gerar-btn');
  if (generateBtn) {
    generateBtn.addEventListener('click', () => {
      // Add click animation
      generateBtn.style.transform = 'scale(0.95)';
      setTimeout(() => {
        generateBtn.style.transform = 'scale(1)';
      }, 120);
      
      // Generate report
      generateReport();
    });
  }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  setupParticles();
  setupNavigation();
  setupPeriodSelection();
  setupChartTabs();
  setupSort();
  setupRefreshButton();
  setupExport();
  setupGenerateButton();
  
  // Generate initial report
  generateReport();
});
