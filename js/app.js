// ── Icons & Constants ─────────────────────────────────────────────────────────
const CATEGORY_META = {
  food: {
    label: 'Food',
    color: '#22c55e',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`,
  },
  transport: {
    label: 'Transport',
    color: '#14b8a6',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>`,
  },
  bills: {
    label: 'Bills',
    color: '#38bdf8',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v.5"/><path d="M12 6v.5"/></svg>`,
  },
  fun: {
    label: 'Fun',
    color: '#eab308',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="11" x2="10" y2="11"/><line x1="8" y1="9" x2="8" y2="13"/><line x1="15" y1="12" x2="15.01" y2="12"/><line x1="18" y1="10" x2="18.01" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/></svg>`,
  },
};

const CATEGORIES = Object.keys(CATEGORY_META);
const VALID_CATEGORIES = new Set(CATEGORIES);

const MOON_SVG = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
const SUN_SVG  = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
const EDIT_SVG = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>`;
const TRASH_SVG = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`;
const RECEIPT_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/></svg>`;

// ── State ─────────────────────────────────────────────────────────────────────
let transactions = loadTransactions();
let spendLimit   = loadSpendLimit();
let activeFilter = 'all';
let searchQuery  = '';
let chart        = null;
let toastTimer   = null;

function loadTransactions() {
  try {
    const raw = JSON.parse(localStorage.getItem('txns') || '[]');
    if (!Array.isArray(raw)) return [];
    return raw.filter(
      (t) =>
        t &&
        typeof t.name === 'string' &&
        typeof t.amount === 'number' &&
        Number.isFinite(t.amount) &&
        t.amount > 0 &&
        VALID_CATEGORIES.has(t.category)
    );
  } catch {
    return [];
  }
}

function loadSpendLimit() {
  const val = parseFloat(localStorage.getItem('spendLimit'));
  return Number.isFinite(val) && val > 0 ? val : 0;
}

function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function fmt(n) {
  if (n >= 1_000_000) return 'Rp ' + (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1_000)     return 'Rp ' + (n / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
  return 'Rp ' + n.toLocaleString('id-ID');
}

function fmtFull(n) {
  return 'Rp ' + Number(n).toLocaleString('id-ID');
}

function fmtDate(ts) {
  const num = Number(ts);
  if (!Number.isFinite(num) || num <= 0) return '';
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(num));
}

function save() {
  localStorage.setItem('txns', JSON.stringify(transactions));
}

function escHtml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg, isError = false) {
  const t = document.getElementById('toast');
  clearTimeout(toastTimer);
  t.textContent = msg;
  t.className = 'toast' + (isError ? ' error' : '');
  void t.offsetWidth;
  t.classList.add('show');
  toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

// ── Dark / Light Mode ─────────────────────────────────────────────────────────
function initTheme() {
  const saved = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  document.getElementById('themeToggle').innerHTML = saved === 'dark' ? MOON_SVG : SUN_SVG;
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  document.getElementById('themeToggle').innerHTML = next === 'dark' ? MOON_SVG : SUN_SVG;
  renderChart(getCategoryTotals());
}

document.getElementById('themeToggle').addEventListener('click', toggleTheme);

// ── Spend Limit ───────────────────────────────────────────────────────────────
function setLimit(event) {
  if (event) event.preventDefault();
  const val = parseFloat(document.getElementById('limitInput').value);
  if (!val || val <= 0) { showToast('Enter a valid spending limit', true); return; }
  spendLimit = val;
  localStorage.setItem('spendLimit', val);
  showToast('Spending limit set to ' + fmtFull(val));
  render();
}

function resetLimit() {
  spendLimit = 0;
  localStorage.removeItem('spendLimit');
  document.getElementById('limitInput').value = '';
  showToast('Spending limit cleared');
  render();
}

document.getElementById('resetLimitBtn').addEventListener('click', resetLimit);

function renderLimitStatus(total) {
  const el        = document.getElementById('limitStatus');
  const input     = document.getElementById('limitInput');
  const card      = document.getElementById('balanceCard');
  const resetBtn  = document.getElementById('resetLimitBtn');
  const pill      = document.getElementById('budgetPill');
  const pillLbl   = document.getElementById('budgetPillLabel');
  const pillVal   = document.getElementById('budgetPillVal');
  const progWrap  = document.getElementById('heroProgressWrap');
  const progFill  = document.getElementById('heroProgressFill');
  const progPct   = document.getElementById('heroProgressPct');
  const progLimit = document.getElementById('heroProgressLimit');

  if (!spendLimit) {
    el.textContent = '';
    el.className = 'limit-status';
    card.classList.remove('over-limit');
    resetBtn.hidden = true;
    pill.hidden = true;
    progWrap.hidden = true;
    return;
  }

  if (!input.value) input.value = spendLimit;
  resetBtn.hidden = false;
  pill.hidden = false;
  progWrap.hidden = false;

  const pct  = Math.min((total / spendLimit) * 100, 100);
  const over = total > spendLimit;
  const diff = Math.abs(spendLimit - total);

  pillLbl.textContent = over ? 'Over by' : 'Remaining';
  pillVal.textContent = fmtFull(diff);

  progFill.style.width = pct.toFixed(1) + '%';
  progPct.textContent  = Math.round((total / spendLimit) * 100) + '% used';
  progLimit.textContent = 'Limit: ' + fmtFull(spendLimit);

  el.className = 'limit-status ' + (over ? 'over' : 'safe');
  el.innerHTML = over
    ? `Over limit! Spent <strong>${fmtFull(total)}</strong> of <strong>${fmtFull(spendLimit)}</strong>`
    : `Within limit — <strong>${fmtFull(diff)}</strong> remaining`;

  card.classList.toggle('over-limit', over);
}

// ── Add / Edit / Delete Transactions ──────────────────────────────────────────
function handleSubmit(event) {
  event.preventDefault();

  const name     = document.getElementById('itemName').value.trim();
  const amount   = parseFloat(document.getElementById('itemAmount').value);
  const category = document.getElementById('itemCategory').value;

  if (!name)                  { showToast('Please enter an item name', true); return; }
  if (!amount || amount <= 0) { showToast('Please enter a valid amount', true); return; }

  transactions.unshift({
    id: generateId(),
    createdAt: Date.now(),
    name,
    amount,
    category,
  });
  save();
  render();

  document.getElementById('txnForm').reset();
  showToast('Transaction added');
}

function openEditModal(id) {
  const txn = transactions.find(t => String(t.id) === String(id));
  if (!txn) return;
  document.getElementById('editId').value = txn.id;
  document.getElementById('editName').value = txn.name;
  document.getElementById('editAmount').value = txn.amount;
  document.getElementById('editCategory').value = txn.category;
  document.getElementById('editModal').hidden = false;
  document.getElementById('editName').focus();
}

function closeEditModal() {
  document.getElementById('editModal').hidden = true;
}

function saveEdit(event) {
  event.preventDefault();
  const id       = document.getElementById('editId').value;
  const name     = document.getElementById('editName').value.trim();
  const amount   = parseFloat(document.getElementById('editAmount').value);
  const category = document.getElementById('editCategory').value;

  if (!name)                  { showToast('Please enter an item name', true); return; }
  if (!amount || amount <= 0) { showToast('Please enter a valid amount', true); return; }

  transactions = transactions.map(t =>
    String(t.id) === String(id) ? { ...t, name, amount, category } : t
  );
  save();
  render();
  closeEditModal();
  showToast('Transaction updated');
}

function deleteTransaction(id) {
  transactions = transactions.filter(t => String(t.id) !== String(id));
  save();
  render();
  showToast('Transaction deleted');
}

function clearAllTransactions() {
  if (transactions.length === 0) return;
  if (!window.confirm(`Delete all ${transactions.length} transactions? This cannot be undone.`)) return;
  transactions = [];
  save();
  render();
  showToast('All transactions cleared');
}

document.getElementById('txnList').addEventListener('click', (event) => {
  const delBtn = event.target.closest('.btn-del');
  if (delBtn) { deleteTransaction(delBtn.dataset.id); return; }

  const editBtn = event.target.closest('.btn-edit');
  if (editBtn) { openEditModal(editBtn.dataset.id); }
});

document.getElementById('closeModalBtn').addEventListener('click', closeEditModal);
document.getElementById('cancelModalBtn').addEventListener('click', closeEditModal);
document.getElementById('editModal').addEventListener('click', (event) => {
  if (event.target.id === 'editModal') closeEditModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !document.getElementById('editModal').hidden) {
    closeEditModal();
  }
});
document.getElementById('clearAllBtn').addEventListener('click', clearAllTransactions);

// ── Export CSV ────────────────────────────────────────────────────────────────
function exportCSV() {
  if (transactions.length === 0) {
    showToast('No transactions to export', true);
    return;
  }
  const header = ['Date', 'Item Name', 'Category', 'Amount (IDR)'];
  const rows = transactions.map(t => {
    const date = fmtDate(t.createdAt || t.id);
    const safeName = '"' + t.name.replace(/"/g, '""') + '"';
    return [ `"${date}"`, safeName, CATEGORY_META[t.category].label, t.amount ].join(',');
  });
  const csv  = [header.join(','), ...rows].join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href = url;
  a.download = `simpeno-expenses-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('CSV exported');
}

document.getElementById('exportCsvBtn').addEventListener('click', exportCSV);

// ── Search, Filter & Sort ─────────────────────────────────────────────────────
document.getElementById('searchInput').addEventListener('input', (event) => {
  searchQuery = event.target.value.trim().toLowerCase();
  renderList();
});

document.getElementById('filterPills').addEventListener('click', (event) => {
  const pill = event.target.closest('.filter-pill');
  if (!pill) return;
  activeFilter = pill.dataset.filter;
  document.querySelectorAll('.filter-pill').forEach(p => p.classList.toggle('active', p === pill));
  renderList();
});

function getFilteredAndSorted() {
  const mode = document.getElementById('sortSelect').value;
  let list = transactions.filter(t => {
    const matchesCat = activeFilter === 'all' || t.category === activeFilter;
    const matchesSearch = !searchQuery || t.name.toLowerCase().includes(searchQuery);
    return matchesCat && matchesSearch;
  });

  if (mode === 'amount-desc') return list.sort((a, b) => b.amount - a.amount);
  if (mode === 'amount-asc')  return list.sort((a, b) => a.amount - b.amount);
  if (mode === 'category')    return list.sort((a, b) => a.category.localeCompare(b.category));
  return list;
}

// ── Render ────────────────────────────────────────────────────────────────────
function getCategoryTotals() {
  const totals = { food: 0, transport: 0, bills: 0, fun: 0 };
  transactions.forEach(t => {
    if (totals[t.category] !== undefined) totals[t.category] += t.amount;
  });
  return totals;
}

function render() {
  const total  = transactions.reduce((s, t) => s + t.amount, 0);
  const totals = getCategoryTotals();

  document.getElementById('totalAmount').textContent = fmtFull(total);
  document.getElementById('totalMeta').textContent =
    transactions.length + ' transaction' + (transactions.length !== 1 ? 's' : '');

  document.getElementById('statFood').textContent      = fmt(totals.food);
  document.getElementById('statTransport').textContent = fmt(totals.transport);
  document.getElementById('statBills').textContent     = fmt(totals.bills);
  document.getElementById('statFun').textContent       = fmt(totals.fun);

  document.getElementById('clearAllBtn').hidden = transactions.length === 0;

  renderLimitStatus(total);
  renderChart(totals);
  renderList();
}

// ── Render Chart ──────────────────────────────────────────────────────────────
function renderChart(totals) {
  const data   = CATEGORIES.map(c => totals[c]);
  const total  = data.reduce((a, b) => a + b, 0);
  const labels = CATEGORIES.map(c => CATEGORY_META[c].label);
  const colors = CATEGORIES.map(c => CATEGORY_META[c].color);
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';

  let topLabel = '—';
  if (total > 0) topLabel = labels[data.indexOf(Math.max(...data))];
  document.getElementById('chartCenterVal').textContent = topLabel;

  const emptyColor = isDark ? '#1c2b22' : '#dcebe0';
  const datasetData = total > 0 ? data : CATEGORIES.map(() => 1);
  const datasetColors = total > 0 ? colors : CATEGORIES.map(() => emptyColor);
  const tooltipConfig = {
    enabled: total > 0,
    callbacks: {
      label: (ctx) => {
        const pct = total > 0 ? ((ctx.raw / total) * 100).toFixed(1) : 0;
        return ` ${fmtFull(ctx.raw)} (${pct}%)`;
      }
    },
    backgroundColor: isDark ? '#15201a' : '#ffffff',
    borderColor: isDark ? '#213429' : '#cde0d2',
    borderWidth: 1,
    titleColor: isDark ? '#ecf7f0' : '#0c1f13',
    bodyColor: isDark ? '#9ab8a6' : '#4a6653',
    padding: 10,
  };

  if (chart) {
    chart.data.datasets[0].data = datasetData;
    chart.data.datasets[0].backgroundColor = datasetColors;
    chart.options.plugins.tooltip = tooltipConfig;
    chart.update();
    return;
  }

  const ctx = document.getElementById('pieChart').getContext('2d');
  chart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data: datasetData,
        backgroundColor: datasetColors,
        borderWidth: 0,
        hoverOffset: 6,
      }]
    },
    options: {
      cutout: '68%',
      plugins: {
        legend: { display: false },
        tooltip: tooltipConfig
      },
      animation: { animateRotate: true, duration: 450 }
    }
  });
}

// ── Render List ───────────────────────────────────────────────────────────────
function renderList() {
  const list  = document.getElementById('txnList');
  const count = document.getElementById('txnCount');
  const items = getFilteredAndSorted();

  count.textContent = items.length === transactions.length
    ? `${transactions.length} item${transactions.length !== 1 ? 's' : ''}`
    : `${items.length} of ${transactions.length}`;

  if (transactions.length === 0) {
    list.innerHTML = `
      <li>
        <div class="empty-state">
          <div class="empty-icon">${RECEIPT_SVG}</div>
          <p>No transactions yet.<br>Add one on the left to start tracking.</p>
        </div>
      </li>`;
    return;
  }

  if (items.length === 0) {
    list.innerHTML = `
      <li>
        <div class="empty-state">
          <div class="empty-icon">${RECEIPT_SVG}</div>
          <p>No matching transactions found.</p>
        </div>
      </li>`;
    return;
  }

  list.innerHTML = items.map(t => {
    const meta     = CATEGORY_META[t.category];
    const dateStr  = fmtDate(t.createdAt || t.id);
    const metaText = dateStr ? `${meta.label} · ${dateStr}` : meta.label;
    const safeId   = escHtml(String(t.id));

    return `
      <li class="txn-item">
        <div class="txn-icon ${t.category}" aria-hidden="true">${meta.svg}</div>
        <div class="txn-info">
          <div class="txn-name">${escHtml(t.name)}</div>
          <div class="txn-cat">${metaText}</div>
        </div>
        <div class="txn-amount ${t.category}">${fmtFull(t.amount)}</div>
        <div class="txn-actions">
          <button type="button" class="btn-icon-only btn-edit" data-id="${safeId}" title="Edit" aria-label="Edit transaction">${EDIT_SVG}</button>
          <button type="button" class="btn-icon-only btn-del" data-id="${safeId}" title="Delete" aria-label="Delete transaction">${TRASH_SVG}</button>
        </div>
      </li>
    `;
  }).join('');
}

// ── Init ──────────────────────────────────────────────────────────────────────
initTheme();
render();
