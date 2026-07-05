// Share Dividend AI - Main Application Coordinator

import { stocksData, dividendGuide, getLastDateToBuy } from './data.js';
import { getAIResponse } from './ai-assistant.js';
import { calculateDividendPayout } from './calculator.js';

// Application State
const state = {
  theme: localStorage.getItem('dividend-ai-theme') || 'dark',
  currentTab: 'dashboard',
  selectedCalculatorStock: stocksData[0].ticker,
  calculatorInputType: 'shares', // 'shares' or 'amount'
  calculatorInputValue: 100,
  searchQuery: '',
  exchangeFilter: 'all',
  sectorFilter: 'all',
  activeAccordionIndex: -1,
  chartInstance: null
};

// DOM Elements Cache
const elements = {
  body: document.body,
  themeToggle: document.getElementById('theme-toggle'),
  themeIcon: document.querySelector('#theme-toggle i'),
  navItems: document.querySelectorAll('.nav-item'),
  panels: document.querySelectorAll('.tab-panel'),
  mobileMenuBtn: document.getElementById('mobile-menu-btn'),
  sidebar: document.querySelector('.sidebar'),
  
  // Dashboard Elements
  statAvgYield: document.getElementById('stat-avg-yield'),
  statTotalTracked: document.getElementById('stat-total-tracked'),
  statNextDiv: document.getElementById('stat-next-div'),
  statTotalPayouts: document.getElementById('stat-total-payouts'),
  topYieldersGrid: document.getElementById('top-yielders-grid'),
  upcomingTableBody: document.querySelector('#upcoming-table tbody'),
  searchInput: document.getElementById('search-stock'),
  exchangeSelect: document.getElementById('filter-exchange'),
  sectorSelect: document.getElementById('filter-sector'),
  
  // Modal Elements
  modalOverlay: document.getElementById('stock-detail-modal'),
  modalClose: document.getElementById('modal-close-btn'),
  modalTitle: document.getElementById('modal-title'),
  modalTicker: document.getElementById('modal-ticker'),
  modalSector: document.getElementById('modal-sector'),
  modalPrice: document.getElementById('modal-price'),
  modalYield: document.getElementById('modal-yield'),
  modalPe: document.getElementById('modal-pe'),
  modalMarketCap: document.getElementById('modal-market-cap'),
  modalPayout: document.getElementById('modal-payout'),
  modalGrowth: document.getElementById('modal-growth'),
  modalExDate: document.getElementById('modal-ex-date'),
  modalRecordDate: document.getElementById('modal-record-date'),
  modalBuyDate: document.getElementById('modal-buy-date'),
  modalPayDate: document.getElementById('modal-pay-date'),
  modalFrequency: document.getElementById('modal-frequency'),
  
  // Calculator Elements
  calcStockSelect: document.getElementById('calc-stock-select'),
  calcTypeShares: document.getElementById('calc-type-shares'),
  calcTypeAmount: document.getElementById('calc-type-amount'),
  calcNumberInput: document.getElementById('calc-num-input'),
  calcRangeSlider: document.getElementById('calc-slider'),
  calcSliderLabel: document.getElementById('slider-label'),
  calcResTotalInvested: document.getElementById('res-total-invested'),
  calcResShares: document.getElementById('res-shares'),
  calcResGrossDiv: document.getElementById('res-gross-div'),
  calcResTds: document.getElementById('res-tds'),
  calcResNetDiv: document.getElementById('res-net-div'),
  calcWarningText: document.getElementById('calc-warning-text'),
  calcWarningCountdown: document.getElementById('calc-warning-countdown'),
  
  // AI Assistant Elements
  chatMessages: document.getElementById('chat-messages-container'),
  chatInput: document.getElementById('chat-user-input'),
  chatSendBtn: document.getElementById('chat-send-btn'),
  chatChips: document.getElementById('chat-chips-container'),
  
  // Guide Elements
  termsGrid: document.getElementById('guide-terms-grid')
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initDashboardStats();
  initFilters();
  initCalculator();
  initAIStory();
  initGuide();
  
  // Initial renders
  renderTopYielders();
  renderUpcomingTable();
  updateCalculatorResults();
  
  // Handle resizing/closing drawer
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      elements.sidebar.classList.remove('mobile-open');
    }
  });
});

// Theme Logic
function initTheme() {
  elements.body.setAttribute('data-theme', state.theme);
  updateThemeIcon();
  
  elements.themeToggle.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    elements.body.setAttribute('data-theme', state.theme);
    localStorage.setItem('dividend-ai-theme', state.theme);
    updateThemeIcon();
  });
}

function updateThemeIcon() {
  if (state.theme === 'dark') {
    elements.themeIcon.className = 'fa-solid fa-sun';
  } else {
    elements.themeIcon.className = 'fa-solid fa-moon';
  }
}

// Navigation / Drawer Logic
function initNavigation() {
  elements.navItems.forEach(item => {
    item.addEventListener('click', () => {
      const tab = item.getAttribute('data-tab');
      switchTab(tab);
      
      // Update UI active state
      elements.navItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      
      // Close mobile sidebar
      elements.sidebar.classList.remove('mobile-open');
    });
  });
  
  elements.mobileMenuBtn.addEventListener('click', () => {
    elements.sidebar.classList.toggle('mobile-open');
  });
}

function switchTab(tabId) {
  state.currentTab = tabId;
  elements.panels.forEach(panel => {
    if (panel.id === `${tabId}-panel`) {
      panel.classList.add('active');
    } else {
      panel.classList.remove('active');
    }
  });
}

// Dashboard Statistics Calculation
function initDashboardStats() {
  // 1. Average Yield
  const totalYield = stocksData.reduce((acc, stock) => acc + stock.yield, 0);
  const avgYield = (totalYield / stocksData.length).toFixed(2);
  elements.statAvgYield.textContent = `${avgYield}%`;
  
  // 2. Total Tracked
  elements.statTotalTracked.textContent = stocksData.length;
  
  // 3. Next Dividend
  const sortedByExDate = [...stocksData].sort((a, b) => new Date(a.exDate) - new Date(b.exDate));
  // Let's assume today is July 5, 2026. Filter for dates after today
  const today = new Date("2026-07-05");
  const upcoming = sortedByExDate.filter(s => new Date(s.exDate) >= today);
  if (upcoming.length > 0) {
    elements.statNextDiv.textContent = upcoming[0].ticker;
    elements.statTotalPayouts.textContent = `Next Ex-date: ${upcoming[0].exDate}`;
  } else {
    elements.statNextDiv.textContent = "N/A";
    elements.statTotalPayouts.textContent = "No upcoming payouts";
  }
}

// Filter Dropdowns Init
function initFilters() {
  // Populate sector filter dynamically
  const sectors = [...new Set(stocksData.map(s => s.sector))];
  sectors.forEach(sector => {
    const option = document.createElement('option');
    option.value = sector;
    option.textContent = sector;
    elements.sectorSelect.appendChild(option);
  });
  
  elements.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value.toLowerCase();
    renderUpcomingTable();
  });
  
  elements.exchangeSelect.addEventListener('change', (e) => {
    state.exchangeFilter = e.target.value;
    renderUpcomingTable();
  });
  
  elements.sectorSelect.addEventListener('change', (e) => {
    state.sectorFilter = e.target.value;
    renderUpcomingTable();
  });
}

// Render Top % Yield Stocks
function renderTopYielders() {
  const sorted = [...stocksData].sort((a, b) => b.yield - a.yield).slice(0, 3);
  elements.topYieldersGrid.innerHTML = '';
  
  sorted.forEach(stock => {
    const card = document.createElement('div');
    card.className = 'yielder-card';
    card.innerHTML = `
      <div class="card-top">
        <span class="ticker-badge">${stock.ticker}</span>
        <div class="exchange-indicators">
          ${stock.exchanges.map(ex => `<span class="ex-badge ${ex.toLowerCase()}">${ex}</span>`).join('')}
        </div>
      </div>
      <h4 class="stock-name" title="${stock.name}">${stock.name}</h4>
      <p class="stock-sector">${stock.sector}</p>
      <div class="yield-display">
        <span class="yield-label">Div. Yield</span>
        <span class="yield-num">${stock.yield}%</span>
      </div>
      <div class="card-footer">
        <div class="price-container">
          <span>Price</span>
          <p>₹${stock.price.toFixed(2)}</p>
        </div>
        <div class="upcoming-container">
          <span>Dividend</span>
          <p>₹${stock.dividendPerShare.toFixed(2)}</p>
        </div>
      </div>
    `;
    card.addEventListener('click', () => openStockDetail(stock));
    elements.topYieldersGrid.appendChild(card);
  });
}

// Render Upcoming Schedule Table
function renderUpcomingTable() {
  elements.upcomingTableBody.innerHTML = '';
  const today = new Date("2026-07-05");
  
  const filtered = stocksData.filter(stock => {
    const matchesSearch = stock.name.toLowerCase().includes(state.searchQuery) || stock.ticker.toLowerCase().includes(state.searchQuery);
    const matchesExchange = state.exchangeFilter === 'all' || stock.exchanges.includes(state.exchangeFilter.toUpperCase());
    const matchesSector = state.sectorFilter === 'all' || stock.sector === state.sectorFilter;
    
    return matchesSearch && matchesExchange && matchesSector;
  });
  
  if (filtered.length === 0) {
    elements.upcomingTableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted);">No stocks matched your criteria.</td></tr>`;
    return;
  }

  filtered.forEach(stock => {
    const buyDateStr = getLastDateToBuy(stock.exDate);
    const buyDate = new Date(buyDateStr);
    
    // Calculate time differences relative to virtual today (July 5, 2026)
    const diffTime = buyDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    let countdownBadgeHtml = '';
    if (diffDays < 0) {
      countdownBadgeHtml = `<span class="date-critical-pill" style="background: rgba(107,114,128,0.1); color: var(--text-muted); border-color: rgba(107,114,128,0.2);">Passed</span>`;
    } else if (diffDays === 0) {
      countdownBadgeHtml = `<span class="date-critical-pill countdown-urgent"><i class="fa-solid fa-clock"></i> Last Day!</span>`;
    } else if (diffDays <= 3) {
      countdownBadgeHtml = `<span class="date-critical-pill countdown-urgent" style="background: rgba(245,158,11,0.1); color: var(--accent-amber); border-color: rgba(245,158,11,0.2);"><i class="fa-solid fa-triangle-exclamation"></i> ${diffDays}d left</span>`;
    } else {
      countdownBadgeHtml = `<span class="date-critical-pill" style="background: rgba(16,185,129,0.1); color: var(--accent-emerald); border-color: rgba(16,185,129,0.2);"><i class="fa-solid fa-circle-check"></i> ${diffDays}d left</span>`;
    }
    
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>
        <div class="stock-cell-info">
          <span class="stock-cell-ticker">${stock.ticker}</span>
          <span class="stock-cell-name">${stock.name}</span>
        </div>
      </td>
      <td>₹${stock.price.toFixed(2)}</td>
      <td><strong>${stock.yield}%</strong></td>
      <td>₹${stock.dividendPerShare.toFixed(2)}</td>
      <td>${stock.exDate}</td>
      <td>
        <div style="display: flex; align-items: center; gap: 8px;">
          <span>${buyDateStr}</span>
          ${countdownBadgeHtml}
        </div>
      </td>
      <td>${stock.paymentDate}</td>
    `;
    
    tr.addEventListener('click', () => openStockDetail(stock));
    elements.upcomingTableBody.appendChild(tr);
  });
}

// Modal handling
function openStockDetail(stock) {
  elements.modalTitle.textContent = stock.name;
  elements.modalTicker.textContent = stock.ticker;
  elements.modalSector.textContent = stock.sector;
  elements.modalPrice.textContent = `₹${stock.price.toFixed(2)}`;
  elements.modalYield.textContent = `${stock.yield}% Yield`;
  elements.modalPe.textContent = stock.peRatio || 'N/A';
  elements.modalMarketCap.textContent = stock.marketCapCr ? `₹${(stock.marketCapCr / 1000).toFixed(1)}k Cr` : 'N/A';
  elements.modalPayout.textContent = stock.payoutRatio ? `${stock.payoutRatio}%` : 'N/A';
  elements.modalGrowth.textContent = stock.growthRate5Yr ? `${stock.growthRate5Yr}%` : 'N/A';
  elements.modalExDate.textContent = stock.exDate;
  elements.modalRecordDate.textContent = stock.recordDate;
  
  const buyDate = getLastDateToBuy(stock.exDate);
  elements.modalBuyDate.textContent = buyDate;
  elements.modalPayDate.textContent = stock.paymentDate;
  elements.modalFrequency.textContent = stock.frequency || 'Annual';
  
  elements.modalOverlay.classList.add('active');
  
  // Render Chart
  setTimeout(() => renderHistoryChart(stock.history), 100);
}

// Close Modal Bindings
elements.modalClose.addEventListener('click', () => {
  elements.modalOverlay.classList.remove('active');
});
elements.modalOverlay.addEventListener('click', (e) => {
  if (e.target === elements.modalOverlay) {
    elements.modalOverlay.classList.remove('active');
  }
});

// Render Modal History Chart
function renderHistoryChart(historyData) {
  const canvas = document.getElementById('modal-chart-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  if (state.chartInstance) {
    state.chartInstance.destroy();
  }
  
  state.chartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: historyData.map(h => h.year),
      datasets: [{
        label: 'Dividend per Share (₹)',
        data: historyData.map(h => h.dividend),
        backgroundColor: 'rgba(16, 185, 129, 0.65)',
        borderColor: '#10b981',
        borderWidth: 1.5,
        borderRadius: 8,
        barThickness: 32
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          padding: 12,
          backgroundColor: '#131929',
          titleFont: { family: 'Outfit', size: 13 },
          bodyFont: { family: 'Inter', size: 12 },
          borderColor: 'rgba(255, 255, 255, 0.08)',
          borderWidth: 1
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(255, 255, 255, 0.04)' },
          ticks: { color: '#9ca3af', font: { family: 'Inter', size: 11 } }
        },
        x: {
          grid: { display: false },
          ticks: { color: '#9ca3af', font: { family: 'Outfit', size: 12 } }
        }
      }
    }
  });
}

// Calculator Logic Setup
function initCalculator() {
  // Populate stock select
  elements.calcStockSelect.innerHTML = '';
  stocksData.forEach(stock => {
    const opt = document.createElement('option');
    opt.value = stock.ticker;
    opt.textContent = `${stock.ticker} (₹${stock.price.toFixed(0)})`;
    elements.calcStockSelect.appendChild(opt);
  });
  
  // Calculator Type toggles
  elements.calcTypeShares.addEventListener('click', () => {
    state.calculatorInputType = 'shares';
    elements.calcTypeShares.classList.add('active');
    elements.calcTypeAmount.classList.remove('active');
    
    // Set typical initial value for shares
    state.calculatorInputValue = 100;
    elements.calcNumberInput.value = 100;
    elements.calcRangeSlider.min = 10;
    elements.calcRangeSlider.max = 1000;
    elements.calcRangeSlider.step = 10;
    elements.calcRangeSlider.value = 100;
    elements.calcSliderLabel.textContent = "Number of Shares";
    
    updateCalculatorResults();
  });
  
  elements.calcTypeAmount.addEventListener('click', () => {
    state.calculatorInputType = 'amount';
    elements.calcTypeAmount.classList.add('active');
    elements.calcTypeShares.classList.remove('active');
    
    // Set typical initial value for investment amount
    state.calculatorInputValue = 50000;
    elements.calcNumberInput.value = 50000;
    elements.calcRangeSlider.min = 5000;
    elements.calcRangeSlider.max = 500000;
    elements.calcRangeSlider.step = 5000;
    elements.calcRangeSlider.value = 50000;
    elements.calcSliderLabel.textContent = "Investment Capital (₹)";
    
    updateCalculatorResults();
  });
  
  // Stock Selection Change
  elements.calcStockSelect.addEventListener('change', (e) => {
    state.selectedCalculatorStock = e.target.value;
    updateCalculatorResults();
  });
  
  // Number inputs
  elements.calcNumberInput.addEventListener('input', (e) => {
    let val = parseFloat(e.target.value) || 0;
    state.calculatorInputValue = val;
    elements.calcRangeSlider.value = val;
    updateCalculatorResults();
  });
  
  // Slider input
  elements.calcRangeSlider.addEventListener('input', (e) => {
    let val = parseFloat(e.target.value);
    state.calculatorInputValue = val;
    elements.calcNumberInput.value = val;
    updateCalculatorResults();
  });
}

function updateCalculatorResults() {
  const result = calculateDividendPayout(
    state.selectedCalculatorStock,
    state.calculatorInputValue,
    state.calculatorInputType
  );
  
  // Update Results in DOM
  elements.calcResTotalInvested.textContent = `₹${result.totalInvested.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
  elements.calcResShares.textContent = result.shares;
  elements.calcResGrossDiv.textContent = `₹${result.grossDividend.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
  elements.calcResTds.textContent = `₹${result.tds.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
  elements.calcResNetDiv.textContent = `₹${result.netDividend.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
  
  // Find associated stock detail
  const stock = stocksData.find(s => s.ticker === state.selectedCalculatorStock);
  if (stock) {
    const buyDateStr = getLastDateToBuy(stock.exDate);
    const buyDate = new Date(buyDateStr);
    const today = new Date("2026-07-05");
    const diffTime = buyDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    let countdownText = '';
    if (diffDays < 0) {
      countdownText = `Dividend eligibility period closed. Ex-date: ${stock.exDate}`;
    } else if (diffDays === 0) {
      countdownText = `⚠️ CRITICAL: Today is the LAST day to buy to be eligible for this dividend!`;
    } else {
      countdownText = `Buy shares before **${buyDateStr}** (${diffDays} days left) to be eligible for a ₹${stock.dividendPerShare.toFixed(2)} per share payout.`;
    }
    
    elements.calcWarningText.innerHTML = countdownText;
    
    // Add additional info about payment
    elements.calcWarningCountdown.textContent = `Expected payment date: ${stock.paymentDate}`;
  }
}

// AI Assistant Chat Interface
function initAIStory() {
  const welcome = getAIResponse('hello');
  appendMessage('ai', welcome.text);
  renderChips(welcome.suggestions);
  
  elements.chatSendBtn.addEventListener('click', handleUserSendMessage);
  
  elements.chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      handleUserSendMessage();
    }
  });
}

function handleUserSendMessage() {
  const text = elements.chatInput.value.trim();
  if (!text) return;
  
  // Add user message
  appendMessage('user', text);
  elements.chatInput.value = '';
  
  // Show AI typing or immediate response
  setTimeout(() => {
    const aiResponse = getAIResponse(text);
    appendMessage('ai', aiResponse.text);
    renderChips(aiResponse.suggestions);
  }, 300);
}

function appendMessage(sender, text) {
  const msg = document.createElement('div');
  msg.className = `chat-message ${sender}`;
  
  const iconClass = sender === 'ai' ? 'fa-solid fa-brain' : 'fa-solid fa-user';
  const name = sender === 'ai' ? 'AI' : 'You';
  
  // Format basic markdown (bold text ** and bullet points \n- )
  let formattedText = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/^### (.*?)$/gm, '<h3>$1</h3>')
    .replace(/\n- (.*?)/g, '<li>$1</li>')
    .replace(/(<li>.*?<\/li>)/g, '<ul>$1</ul>')
    // clean up consecutive lists
    .replace(/<\/ul>\s*<ul>/g, '');
    
  msg.innerHTML = `
    <div class="msg-avatar">
      <i class="${iconClass}"></i>
    </div>
    <div class="msg-bubble">
      ${formattedText}
    </div>
  `;
  
  elements.chatMessages.appendChild(msg);
  elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
}

function renderChips(suggestions) {
  elements.chatChips.innerHTML = '';
  if (!suggestions) return;
  
  suggestions.forEach(suggest => {
    const chip = document.createElement('button');
    chip.className = 'chip-btn';
    chip.textContent = suggest;
    chip.addEventListener('click', () => {
      elements.chatInput.value = suggest;
      handleUserSendMessage();
    });
    elements.chatChips.appendChild(chip);
  });
}

// Educational Guide Section Init
function initGuide() {
  elements.termsGrid.innerHTML = '';
  
  dividendGuide.keyTerms.forEach((termObj, index) => {
    const acc = document.createElement('div');
    acc.className = 'term-accordion';
    acc.innerHTML = `
      <div class="term-header">
        <h3>${termObj.term}</h3>
        <i class="fa-solid fa-chevron-down"></i>
      </div>
      <div class="term-desc">
        ${termObj.definition}
      </div>
    `;
    
    acc.addEventListener('click', () => {
      const isOpen = acc.classList.contains('open');
      
      // Close all accordions
      document.querySelectorAll('.term-accordion').forEach(a => a.classList.remove('open'));
      
      if (!isOpen) {
        acc.classList.add('open');
      }
    });
    
    elements.termsGrid.appendChild(acc);
  });
}


