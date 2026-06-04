/* ============================================================
   FLOWDESK — app.js
   Complete Dashboard Application Logic
   ============================================================ */

'use strict';

// ── Global State ──────────────────────────────────────────────
const state = {
  currentPage: 'dashboard',
  clientFilter: 'all',
  clientView: 'grid',
  projectView: 'cards',
  taskFilter: 'all',
  invoiceFilter: 'all',
  sidebarCollapsed: false,
  aiChatOpen: false,
  calMonth: new Date().getMonth(),
  calYear: new Date().getFullYear(),
  notifications: [],
};

// ── DUMMY DATA ────────────────────────────────────────────────
const data = {
  clients: [
    { id:1, name:'Sarah Chen', company:'Acme Corp', email:'sarah@acme.com', phone:'+1 555-0101', status:'active', projects:4, revenue:'$24,500', industry:'Technology', avatar:'#6C63FF', initials:'AC' },
    { id:2, name:'Marcus Lee', company:'Nova Labs', email:'marcus@novalabs.io', phone:'+1 555-0202', status:'active', projects:2, revenue:'$18,200', industry:'Biotech', avatar:'#00C9A7', initials:'NL' },
    { id:3, name:'Priya Sharma', company:'Pixel Studio', email:'priya@pixelstudio.co', phone:'+1 555-0303', status:'active', projects:3, revenue:'$15,800', industry:'Design', avatar:'#FF6B6B', initials:'PS' },
    { id:4, name:'Jake Wilson', company:'TechFlow', email:'jake@techflow.dev', phone:'+1 555-0404', status:'inactive', projects:1, revenue:'$9,300', industry:'Software', avatar:'#F7B731', initials:'TF' },
    { id:5, name:'Amina Diallo', company:'Summit Finance', email:'amina@summit.com', phone:'+1 555-0505', status:'active', projects:2, revenue:'$31,000', industry:'Finance', avatar:'#fd79a8', initials:'SF' },
    { id:6, name:'Ryan Park', company:'Urban Media', email:'ryan@urbanmedia.tv', phone:'+1 555-0606', status:'active', projects:1, revenue:'$7,200', industry:'Media', avatar:'#26de81', initials:'UM' },
    { id:7, name:'Elena Kovač', company:'CloudSys', email:'elena@cloudsys.io', phone:'+1 555-0707', status:'inactive', projects:0, revenue:'$4,100', industry:'Cloud', avatar:'#60D8FF', initials:'CS' },
    { id:8, name:'Tom Okafor', company:'GreenBuild', email:'tom@greenbuild.co', phone:'+1 555-0808', status:'active', projects:2, revenue:'$12,600', industry:'Construction', avatar:'#a29bfe', initials:'GB' },
  ],

  projects: [
    { id:1, name:'Brand Identity System', client:'Acme Corp', progress:75, deadline:'Jun 15, 2025', priority:'high', status:'progress', members:['AC','ML','PS'], budget:'$12,000', spent:'$8,200', tags:['Design','Branding'] },
    { id:2, name:'Mobile App UI/UX', client:'Nova Labs', progress:40, deadline:'Jul 22, 2025', priority:'high', status:'progress', members:['AC','TF'], budget:'$18,500', spent:'$7,400', tags:['Mobile','UX'] },
    { id:3, name:'E-commerce Platform', client:'Pixel Studio', progress:90, deadline:'Jun 5, 2025', priority:'medium', status:'review', members:['PS','AD'], budget:'$24,000', spent:'$21,600', tags:['Web','Dev'] },
    { id:4, name:'Marketing Dashboard', client:'TechFlow', progress:55, deadline:'Aug 1, 2025', priority:'medium', status:'progress', members:['JW'], budget:'$8,000', spent:'$4,400', tags:['Analytics'] },
    { id:5, name:'Annual Report Design', client:'Summit Finance', progress:20, deadline:'Sep 30, 2025', priority:'low', status:'todo', members:['AD'], budget:'$5,500', spent:'$1,100', tags:['Print','Design'] },
    { id:6, name:'Corporate Website', client:'GreenBuild', progress:100, deadline:'May 20, 2025', priority:'medium', status:'done', members:['RP','TF'], budget:'$9,800', spent:'$9,800', tags:['Web'] },
    { id:7, name:'Social Media Kit', client:'Urban Media', progress:65, deadline:'Jun 28, 2025', priority:'low', status:'progress', members:['RP'], budget:'$3,200', spent:'$2,080', tags:['Design'] },
    { id:8, name:'Data Viz Components', client:'CloudSys', progress:30, deadline:'Jul 15, 2025', priority:'high', status:'todo', members:['EK','ML'], budget:'$14,000', spent:'$4,200', tags:['Dev','Data'] },
  ],

  tasks: [
    { id:1, title:'Finalize homepage wireframes', project:'Brand Identity System', priority:'high', due:'Today', done:false },
    { id:2, title:'Client feedback review — Nova Labs', project:'Mobile App UI/UX', priority:'high', due:'Today', done:false },
    { id:3, title:'Export final assets for Pixel Studio', project:'E-commerce Platform', priority:'medium', due:'Tomorrow', done:true },
    { id:4, title:'Write project proposal for Summit Finance', project:'Annual Report', priority:'medium', due:'Jun 5', done:false },
    { id:5, title:'Update component library documentation', project:'Internal', priority:'low', due:'Jun 8', done:false },
    { id:6, title:'Send invoice #INV-0047 to Acme Corp', project:'Finance', priority:'high', due:'Today', done:false },
    { id:7, title:'Research competitor apps for benchmarking', project:'Mobile App UI/UX', priority:'low', due:'Jun 10', done:true },
    { id:8, title:'Prepare presentation slides for kick-off', project:'Marketing Dashboard', priority:'medium', due:'Jun 6', done:false },
    { id:9, title:'Review and sign CloudSys contract', project:'Data Viz', priority:'high', due:'Jun 4', done:false },
    { id:10, title:'Set up Figma workspace for new project', project:'Internal', priority:'low', due:'Jun 7', done:true },
  ],

  invoices: [
    { id:'INV-0051', client:'Acme Corp', project:'Brand Identity', amount:5800, due:'Jun 15, 2025', status:'pending' },
    { id:'INV-0050', client:'Nova Labs', project:'Mobile App UI', amount:7200, due:'May 30, 2025', status:'overdue' },
    { id:'INV-0049', client:'Pixel Studio', project:'E-commerce Platform', amount:9600, due:'Jun 5, 2025', status:'pending' },
    { id:'INV-0048', client:'Summit Finance', project:'Annual Report', amount:2750, due:'May 28, 2025', status:'overdue' },
    { id:'INV-0047', client:'GreenBuild', project:'Corporate Website', amount:4900, due:'May 20, 2025', status:'paid' },
    { id:'INV-0046', client:'TechFlow', project:'Dashboard', amount:3200, due:'May 15, 2025', status:'paid' },
    { id:'INV-0045', client:'Urban Media', project:'Social Media Kit', amount:1600, due:'May 10, 2025', status:'paid' },
    { id:'INV-0044', client:'Acme Corp', project:'Brand Strategy', amount:12000, due:'Apr 30, 2025', status:'paid' },
  ],

  payments: [
    { name:'Acme Corp — Brand Strategy', date:'Apr 30, 2025', amount:'+$12,000', type:'credit', icon:'💼' },
    { name:'Stripe Processing Fee', date:'Apr 30, 2025', amount:'-$348', type:'debit', icon:'💳' },
    { name:'Urban Media — Social Kit', date:'May 10, 2025', amount:'+$1,600', type:'credit', icon:'📱' },
    { name:'TechFlow — Dashboard', date:'May 15, 2025', amount:'+$3,200', type:'credit', icon:'📊' },
    { name:'Adobe CC Subscription', date:'May 16, 2025', amount:'-$54', type:'debit', icon:'🎨' },
    { name:'GreenBuild — Website', date:'May 20, 2025', amount:'+$4,900', type:'credit', icon:'🌱' },
    { name:'Figma Business Plan', date:'May 22, 2025', amount:'-$45', type:'debit', icon:'🖌️' },
    { name:'Upwork Project Bonus', date:'May 25, 2025', amount:'+$2,400', type:'credit', icon:'⭐' },
  ],

  meetings: [
    { time:'9:30', am:'AM', title:'Brand Kickoff Review', client:'Acme Corp', type:'Video Call' },
    { time:'2:00', am:'PM', title:'Mobile UX Presentation', client:'Nova Labs', type:'Video Call' },
    { time:'4:30', am:'PM', title:'Contract Sign-off', client:'Summit Finance', type:'Phone' },
  ],

  activities: [
    { icon:'💰', color:'rgba(38,222,129,0.15)', title:'Payment received from Acme Corp', desc:'$12,000 for Brand Strategy project', time:'2h ago' },
    { icon:'✅', color:'rgba(108,99,255,0.15)', title:'Project milestone completed', desc:'E-commerce Platform — Phase 3 done', time:'4h ago' },
    { icon:'💬', color:'rgba(96,216,255,0.15)', title:'New message from Marcus Lee', desc:'Feedback on Mobile App wireframes', time:'5h ago' },
    { icon:'📄', color:'rgba(247,183,49,0.15)', title:'Invoice #INV-0050 overdue', desc:'Nova Labs — $7,200 pending', time:'Yesterday' },
    { icon:'🎉', color:'rgba(253,121,168,0.15)', title:'New project added', desc:'Data Viz Components — CloudSys', time:'2 days ago' },
  ],

  notifications: [
    { icon:'💰', bg:'rgba(38,222,129,0.15)', title:'Payment Received', msg:'Acme Corp paid $12,000', time:'2h ago' },
    { icon:'⚠️', bg:'rgba(255,107,107,0.15)', title:'Invoice Overdue', msg:'Nova Labs INV-0050 is overdue', time:'5h ago' },
    { icon:'📅', bg:'rgba(108,99,255,0.15)', title:'Meeting in 30 min', msg:'Brand Kickoff Review at 9:30 AM', time:'Just now' },
    { icon:'💬', bg:'rgba(96,216,255,0.15)', title:'New Message', msg:'Marcus Lee sent feedback', time:'4h ago' },
  ],
};

// ── AI Responses ───────────────────────────────────────────────
const aiResponses = [
  "Based on your data, you have 3 overdue invoices totalling $9,950. I'd recommend sending reminders today.",
  "Your most profitable client is Acme Corp at $24,500. Consider upselling them on a retainer package.",
  "Your productivity score is 94% this month — that's top 5% among freelancers on FlowDesk!",
  "You have 2 projects due in the next 2 weeks. E-commerce Platform (90%) is nearly done.",
  "I see 6 incomplete tasks today. Want me to prioritize them by deadline and impact?",
  "Your average project completion time is 47 days. Nova Labs' Mobile App is on track.",
  "Revenue is up 23% month-over-month. Your busiest months are March–May historically.",
  "I notice you haven't billed TechFlow for the extra scope work. Should I draft an amendment invoice?",
];

// ── INIT ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNotifications();
  initSidebar();
  initTopbar();
  initMiniCalendar();
  setupKanbanDragAndDrop();
  setupTaskDragAndDrop();

  // Build initial UI for each page
  renderClients();
  renderProjects();
  renderTasks();
  renderInvoices();
  renderPayments();
  renderMeetings();
  renderActivityTimeline();
  renderNotifications();

  // Charts are drawn after onboarding closes
  // to ensure canvas is visible
});

// ── ONBOARDING ────────────────────────────────────────────────
function closeOnboarding() {
  const ob = document.getElementById('onboarding');
  ob.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
  ob.style.opacity = '0';
  ob.style.transform = 'scale(1.02)';
  setTimeout(() => {
    ob.remove();
    const app = document.getElementById('app');
    app.classList.remove('hidden');
    app.style.animation = 'fadeIn 0.4s ease';

    // Draw all charts now that they're visible
    requestAnimationFrame(() => {
      initCharts();
      animateKPICounters();
      animateProductivityScore();
    });
  }, 400);
}

// ── SIDEBAR ───────────────────────────────────────────────────
function initSidebar() {
  const sidebar = document.getElementById('sidebar');
  const toggle = document.getElementById('sidebarToggle');
  const mobileBtn = document.getElementById('mobileMenuBtn');

  // Desktop collapse
  toggle?.addEventListener('click', () => {
    state.sidebarCollapsed = !state.sidebarCollapsed;
    sidebar.classList.toggle('collapsed', state.sidebarCollapsed);
  });

  // Mobile open/close
  mobileBtn?.addEventListener('click', () => {
    sidebar.classList.toggle('mobile-open');
    let overlay = document.querySelector('.sidebar-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'sidebar-overlay';
      overlay.addEventListener('click', closeMobileSidebar);
      document.body.appendChild(overlay);
    }
    overlay.classList.toggle('visible', sidebar.classList.contains('mobile-open'));
  });

  // Nav item clicks
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const page = item.dataset.page;
      if (page) navigateTo(page);
    });
  });
}

function closeMobileSidebar() {
  document.getElementById('sidebar').classList.remove('mobile-open');
  document.querySelector('.sidebar-overlay')?.classList.remove('visible');
}

function navigateTo(page) {
  state.currentPage = page;

  // Update nav
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.page === page);
  });

  // Show page
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(`page-${page}`);
  if (target) target.classList.add('active');

  // Close mobile sidebar
  if (window.innerWidth <= 768) closeMobileSidebar();

  // Lazy-init charts when their page is first shown
  if (page === 'payments') initPaymentCharts();
  if (page === 'projects') initProjectCharts();
}

// ── TOPBAR ────────────────────────────────────────────────────
function initTopbar() {
  // Theme toggle
  document.getElementById('themeToggle').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    setThemeMode(next);
  });

  // Notification panel
  document.getElementById('notifBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    document.getElementById('notifPanel').classList.toggle('open');
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#notifPanel') && !e.target.closest('#notifBtn')) {
      document.getElementById('notifPanel').classList.remove('open');
    }
  });

  // Global search
  document.getElementById('globalSearch').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const q = e.target.value.trim();
      if (q) showToast(`Searching for "${q}"...`, 'info');
    }
  });
}

function setThemeMode(theme) {
  document.documentElement.setAttribute('data-theme', theme);

  // Update settings theme options
  document.querySelectorAll('.theme-option').forEach(o => {
    o.classList.toggle('active', o.dataset.theme === theme);
  });

  // Re-render charts with new theme colors
  Object.values(charts).forEach(c => { if (c) { try { c.update(); } catch(e){} } });
}

function setTheme(theme, el) {
  setThemeMode(theme);
  document.querySelectorAll('.theme-option').forEach(o => o.classList.remove('active'));
  el.classList.add('active');
}

function setAccent(color, el) {
  document.documentElement.style.setProperty('--accent', color);
  document.documentElement.style.setProperty('--accent-soft', hexToRgba(color, 0.15));
  document.documentElement.style.setProperty('--accent-glow', hexToRgba(color, 0.35));
  document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
  showToast('Accent color updated!', 'success');
}

function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1,3), 16);
  const g = parseInt(hex.slice(3,5), 16);
  const b = parseInt(hex.slice(5,7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// ── NOTIFICATIONS ─────────────────────────────────────────────
function renderNotifications() {
  const list = document.getElementById('notifList');
  list.innerHTML = data.notifications.map(n => `
    <div class="notif-item">
      <div class="notif-item-icon" style="background:${n.bg}">${n.icon}</div>
      <div class="notif-item-text">
        <strong>${n.title}</strong>
        <span>${n.msg}</span>
        <span style="display:block;margin-top:2px;font-size:10px">${n.time}</span>
      </div>
    </div>
  `).join('');
}

function clearNotifications() {
  document.getElementById('notifList').innerHTML = `
    <div style="padding:24px;text-align:center;color:var(--text-muted);font-size:13px">
      All caught up! 🎉
    </div>`;
  document.querySelector('.notif-dot')?.remove();
  showToast('All notifications marked as read', 'success');
}

function initNotifications() {
  renderNotifications();
}

// ── KPI COUNTERS ──────────────────────────────────────────────
function animateKPICounters() {
  document.querySelectorAll('.kpi-value[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target);
    const format = el.dataset.format;
    const prefix = el.dataset.prefix || '';
    let start = 0;
    const dur = 1800;
    const step = 16;
    const increment = target / (dur / step);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { start = target; clearInterval(timer); }
      if (format === 'currency') {
        el.textContent = prefix + Math.round(start).toLocaleString();
      } else {
        el.textContent = prefix + Math.round(start);
      }
    }, step);
  });
}

// ── PRODUCTIVITY SCORE ────────────────────────────────────────
function animateProductivityScore() {
  const ring = document.getElementById('scoreRing');
  const numEl = document.getElementById('scoreNum');
  if (!ring || !numEl) return;

  const score = 94;
  const circumference = 314;
  const targetOffset = circumference - (score / 100) * circumference;

  // Add gradient def to SVG
  const svg = ring.closest('svg');
  if (svg && !svg.querySelector('#scoreGrad')) {
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    defs.innerHTML = `
      <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" style="stop-color:#6C63FF"/>
        <stop offset="100%" style="stop-color:#A78BFA"/>
      </linearGradient>`;
    svg.prepend(defs);
  }

  ring.style.stroke = 'url(#scoreGrad)';

  setTimeout(() => {
    ring.style.strokeDashoffset = targetOffset;
  }, 400);

  let count = 0;
  const timer = setInterval(() => {
    count += 2;
    if (count >= score) { count = score; clearInterval(timer); }
    numEl.textContent = count;
  }, 30);
}

// ── CHARTS ────────────────────────────────────────────────────
const charts = {};

function getChartColors() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  return {
    grid: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)',
    text: isDark ? '#8B8FA8' : '#6B6F86',
    accent: getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#6C63FF',
  };
}

function initCharts() {
  if (typeof Chart === 'undefined') {
    // Dynamically load Chart.js
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js';
    script.onload = () => {
      drawEarningsChart();
      drawProjectPieChart();
    };
    document.head.appendChild(script);
  } else {
    drawEarningsChart();
    drawProjectPieChart();
  }
}

function drawEarningsChart() {
  const ctx = document.getElementById('earningsChart');
  if (!ctx) return;
  const c = getChartColors();

  if (charts.earnings) charts.earnings.destroy();

  const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 200);
  gradient.addColorStop(0, hexToRgba(c.accent, 0.4));
  gradient.addColorStop(1, hexToRgba(c.accent, 0.0));

  charts.earnings = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [{
        label: 'Earnings',
        data: [28400, 32100, 38700, 41200, 39800, 48200],
        borderColor: c.accent,
        backgroundColor: gradient,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: c.accent,
        pointRadius: 4,
        pointHoverRadius: 7,
        borderWidth: 2.5,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: 'var(--bg-card)',
          titleColor: 'var(--text-primary)',
          bodyColor: 'var(--text-secondary)',
          borderColor: 'var(--border-strong)',
          borderWidth: 1,
          padding: 12,
          callbacks: { label: ctx => `$${ctx.parsed.y.toLocaleString()}` }
        }
      },
      scales: {
        x: { grid: { color: c.grid }, ticks: { color: c.text, font: { size: 11 } } },
        y: {
          grid: { color: c.grid }, ticks: {
            color: c.text, font: { size: 11 },
            callback: v => '$' + (v/1000).toFixed(0) + 'K'
          }
        }
      },
      interaction: { mode: 'index', intersect: false },
    }
  });
}

function drawProjectPieChart() {
  const ctx = document.getElementById('projectPieChart');
  if (!ctx) return;

  if (charts.pie) charts.pie.destroy();

  const pieData = [
    { label: 'In Progress', value: 5, color: '#6C63FF' },
    { label: 'In Review', value: 2, color: '#60D8FF' },
    { label: 'Completed', value: 3, color: '#26de81' },
    { label: 'Pending', value: 2, color: '#F7B731' },
  ];

  charts.pie = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: pieData.map(d => d.label),
      datasets: [{
        data: pieData.map(d => d.value),
        backgroundColor: pieData.map(d => d.color),
        borderWidth: 0,
        hoverOffset: 6,
      }]
    },
    options: {
      responsive: true,
      cutout: '70%',
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: 'var(--bg-card)',
          titleColor: 'var(--text-primary)',
          bodyColor: 'var(--text-secondary)',
          borderColor: 'var(--border-strong)',
          borderWidth: 1,
        }
      }
    }
  });

  // Render legend
  const legend = document.getElementById('pieLegend');
  if (legend) {
    legend.innerHTML = pieData.map(d => `
      <div class="pie-legend-item">
        <div class="pie-dot" style="background:${d.color}"></div>
        <span style="flex:1;color:var(--text-secondary)">${d.label}</span>
        <span style="font-weight:600;color:var(--text-primary)">${d.value}</span>
      </div>
    `).join('');
  }
}

function initPaymentCharts() {
  if (typeof Chart === 'undefined') return;

  const revenueCtx = document.getElementById('revenueChart');
  if (revenueCtx && !charts.revenue) {
    const c = getChartColors();
    charts.revenue = new Chart(revenueCtx, {
      type: 'bar',
      data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun'],
        datasets: [{
          label: 'Revenue',
          data: [28400, 32100, 38700, 41200, 39800, 48200],
          backgroundColor: hexToRgba(c.accent, 0.7),
          borderRadius: 6,
          borderSkipped: false,
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: c.text } },
          y: { grid: { color: c.grid }, ticks: { color: c.text, callback: v => '$'+(v/1000)+'K' } }
        }
      }
    });
  }

  const clientCtx = document.getElementById('clientRevenueChart');
  if (clientCtx && !charts.clientRev) {
    const c = getChartColors();
    charts.clientRev = new Chart(clientCtx, {
      type: 'bar',
      data: {
        labels: ['Acme', 'Summit', 'Nova', 'Pixel', 'TechFlow', 'GreenBuild'],
        datasets: [{
          data: [24500, 31000, 18200, 15800, 9300, 12600],
          backgroundColor: ['#6C63FF','#00C9A7','#60D8FF','#F7B731','#FF6B6B','#26de81'],
          borderRadius: 6,
          borderSkipped: false,
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { color: c.grid }, ticks: { color: c.text, callback: v => '$'+(v/1000)+'K' } },
          y: { grid: { display: false }, ticks: { color: c.text } }
        }
      }
    });
  }
}

function initProjectCharts() {
  if (typeof Chart === 'undefined') return;

  const barCtx = document.getElementById('projectBarChart');
  if (barCtx && !charts.projBar) {
    const c = getChartColors();
    charts.projBar = new Chart(barCtx, {
      type: 'bar',
      data: {
        labels: data.projects.map(p => p.name.split(' ').slice(0,2).join(' ')),
        datasets: [{
          label: 'Progress %',
          data: data.projects.map(p => p.progress),
          backgroundColor: data.projects.map(p =>
            p.progress >= 80 ? '#26de81' : p.progress >= 50 ? c.accent : '#F7B731'
          ),
          borderRadius: 6,
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: c.text, maxRotation: 30 } },
          y: { grid: { color: c.grid }, ticks: { color: c.text, callback: v => v+'%' }, max: 100 }
        }
      }
    });
  }

  const budgetCtx = document.getElementById('budgetChart');
  if (budgetCtx && !charts.budget) {
    const c = getChartColors();
    charts.budget = new Chart(budgetCtx, {
      type: 'doughnut',
      data: {
        labels: ['Spent', 'Remaining'],
        datasets: [{
          data: [58780, 45720],
          backgroundColor: [c.accent, hexToRgba(c.accent, 0.15)],
          borderWidth: 0,
          cutout: '72%',
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: true,
            position: 'bottom',
            labels: { color: c.text, font: { size: 12 }, padding: 12 }
          }
        }
      }
    });
  }
}

// ── CHART FILTER ──────────────────────────────────────────────
document.querySelectorAll('.filter-btn[data-range]').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.filter-btn[data-range]').forEach(b => b.classList.remove('active'));
    this.classList.add('active');

    // Simulate data update
    if (charts.earnings) {
      const range = this.dataset.range;
      const dataMap = {
        '6m': [28400, 32100, 38700, 41200, 39800, 48200],
        '3m': [38700, 41200, 39800, 48200],
        '1m': [44000, 46200, 48200],
      };
      const labelMap = {
        '6m': ['Jan','Feb','Mar','Apr','May','Jun'],
        '3m': ['Mar','Apr','May','Jun'],
        '1m': ['Week 1','Week 2','Week 3'],
      };
      charts.earnings.data.datasets[0].data = dataMap[range];
      charts.earnings.data.labels = labelMap[range];
      charts.earnings.update();
    }
  });
});

// ── CLIENTS ───────────────────────────────────────────────────
let filteredClients = [...data.clients];

function renderClients() {
  const grid = document.getElementById('clientsGrid');
  if (!grid) return;

  if (filteredClients.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:48px;color:var(--text-muted)">No clients found</div>`;
    return;
  }

  grid.innerHTML = filteredClients.map(c => `
    <div class="client-card" onclick="showToast('Viewing ${c.name}','info')">
      <div class="client-card-header">
        <div class="client-avatar" style="background:${c.avatar}">${c.initials}</div>
        <div>
          <div class="client-name">${c.name}</div>
          <div class="client-company">${c.company}</div>
        </div>
        <span class="badge badge-${c.status}" style="margin-left:auto">${c.status}</span>
      </div>
      <div class="client-stats">
        <div class="client-stat">
          <span class="client-stat-val">${c.projects}</span>
          <span class="client-stat-label">Projects</span>
        </div>
        <div class="client-stat">
          <span class="client-stat-val">${c.revenue}</span>
          <span class="client-stat-label">Revenue</span>
        </div>
        <div class="client-stat">
          <span class="client-stat-val">${c.industry}</span>
          <span class="client-stat-label">Industry</span>
        </div>
      </div>
      <div class="client-footer">
        <span class="client-email">${c.email}</span>
        <div class="client-actions">
          <button class="icon-btn" title="Edit" onclick="event.stopPropagation();showToast('Editing ${c.name}...','info')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          <button class="icon-btn" title="Message" onclick="event.stopPropagation();showToast('Opening chat with ${c.name}','info')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterClients(query) {
  const q = query.toLowerCase();
  filteredClients = data.clients.filter(c =>
    (state.clientFilter === 'all' || c.status === state.clientFilter) &&
    (c.name.toLowerCase().includes(q) || c.company.toLowerCase().includes(q) || c.email.toLowerCase().includes(q))
  );
  renderClients();
}

function filterClientsByStatus(status, el) {
  state.clientFilter = status;
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  filterClients(document.getElementById('clientSearch')?.value || '');
}

function setClientView(view, el) {
  state.clientView = view;
  document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  const grid = document.getElementById('clientsGrid');
  grid.classList.toggle('list-view', view === 'list');
}

function addClient() {
  showToast('Client added successfully!', 'success');
  closeAllModals();
  animateKPICounters();
}

// ── PROJECTS ──────────────────────────────────────────────────
function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  grid.innerHTML = data.projects.map(p => `
    <div class="project-card priority-${p.priority}" onclick="showToast('Opening ${p.name}','info')">
      <div class="project-card-header">
        <div>
          <div class="project-name">${p.name}</div>
          <div class="project-client">${p.client}</div>
        </div>
        <span class="badge badge-${p.priority}">${p.priority}</span>
      </div>
      <div class="project-progress-section">
        <div class="project-progress-label">
          <span>Progress</span>
          <span>${p.progress}%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${p.progress}%"></div>
        </div>
      </div>
      <div class="project-footer">
        <div class="project-members">
          ${p.members.map((m,i) => `
            <div class="member-avatar" style="background:${['#6C63FF','#00C9A7','#FF6B6B','#F7B731'][i%4]}">${m}</div>
          `).join('')}
        </div>
        <div class="project-deadline ${isProjectSoon(p.deadline) ? 'soon' : ''}">
          📅 ${p.deadline}
        </div>
      </div>
    </div>
  `).join('');

  renderKanban();
}

function isProjectSoon(deadline) {
  const d = new Date(deadline);
  const now = new Date();
  return (d - now) < 7 * 24 * 60 * 60 * 1000;
}

function switchProjectView(view, el) {
  state.projectView = view;
  document.querySelectorAll('.proj-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.querySelectorAll('.project-view').forEach(v => v.classList.remove('active-view'));
  document.getElementById(`project${view.charAt(0).toUpperCase() + view.slice(1)}`).classList.add('active-view');

  if (view === 'analytics') initProjectCharts();
}

function addProject() {
  showToast('Project created!', 'success');
  closeAllModals();
}

// ── KANBAN ────────────────────────────────────────────────────
function renderKanban() {
  const cols = { todo: [], progress: [], review: [], done: [] };
  data.projects.forEach(p => {
    if (cols[p.status]) cols[p.status].push(p);
  });

  Object.entries(cols).forEach(([col, projects]) => {
    const container = document.getElementById(`k${col.charAt(0).toUpperCase() + col.slice(1)}`);
    if (!container) return;

    const countEl = container.closest('.kanban-col').querySelector('.kanban-count');
    if (countEl) countEl.textContent = projects.length;

    container.innerHTML = projects.map(p => `
      <div class="kanban-card" draggable="true" data-id="${p.id}" data-col="${col}">
        <div class="kanban-card-title">${p.name}</div>
        <div class="kanban-card-meta">
          <span class="badge badge-${p.priority}">${p.priority}</span>
          <span style="font-size:11px;color:var(--text-muted)">${p.client}</span>
        </div>
      </div>
    `).join('');
  });
}

function setupKanbanDragAndDrop() {
  document.querySelectorAll('.kanban-items').forEach(col => {
    col.addEventListener('dragover', (e) => {
      e.preventDefault();
      col.style.background = 'var(--accent-soft)';
    });

    col.addEventListener('dragleave', () => {
      col.style.background = '';
    });

    col.addEventListener('drop', (e) => {
      e.preventDefault();
      col.style.background = '';
      const id = parseInt(e.dataTransfer.getData('text/plain'));
      const newCol = col.dataset.col;

      const project = data.projects.find(p => p.id === id);
      if (project) {
        project.status = newCol;
        renderKanban();
        showToast(`Moved to ${newCol}`, 'success');
      }
    });
  });

  document.addEventListener('dragstart', (e) => {
    if (e.target.classList.contains('kanban-card')) {
      e.dataTransfer.setData('text/plain', e.target.dataset.id);
      e.target.classList.add('dragging');
    }
  });

  document.addEventListener('dragend', (e) => {
    if (e.target.classList.contains('kanban-card')) {
      e.target.classList.remove('dragging');
    }
  });
}

// ── TASKS ─────────────────────────────────────────────────────
function renderTasks() {
  const list = document.getElementById('taskList');
  if (!list) return;

  const filtered = state.taskFilter === 'all'
    ? data.tasks
    : data.tasks.filter(t => t.priority === state.taskFilter);

  list.innerHTML = filtered.map(t => `
    <div class="task-item ${t.done ? 'completed' : ''}" id="task-${t.id}" draggable="true">
      <div class="task-drag-handle">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="5" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="19" r="1"/></svg>
      </div>
      <div class="task-checkbox ${t.done ? 'checked' : ''}" onclick="toggleTask(${t.id})"></div>
      <div class="task-content">
        <div class="task-title">${t.title}</div>
        <div class="task-project">${t.project}</div>
      </div>
      <div class="task-right">
        <span class="task-due">${t.due}</span>
        <div class="priority-dot ${t.priority}"></div>
      </div>
    </div>
  `).join('');

  updateTaskStats();
}

function toggleTask(id) {
  const task = data.tasks.find(t => t.id === id);
  if (!task) return;
  task.done = !task.done;

  const el = document.getElementById(`task-${id}`);
  if (el) {
    el.style.transition = 'all 0.3s ease';
    renderTasks();
    if (task.done) showToast('Task completed! 🎉', 'success');
  }
}

function updateTaskStats() {
  const total = data.tasks.length;
  const done = data.tasks.filter(t => t.done).length;
  const inProgress = total - done;

  const totalEl = document.getElementById('totalTasks');
  const doneEl = document.getElementById('doneTasks');
  const inProgEl = document.getElementById('inProgressTasks');
  const fillEl = document.getElementById('tasksProgressFill');

  if (totalEl) totalEl.textContent = total;
  if (doneEl) doneEl.textContent = done;
  if (inProgEl) inProgEl.textContent = inProgress;
  if (fillEl) fillEl.style.width = `${(done / total) * 100}%`;
}

function filterTasks(priority, el) {
  state.taskFilter = priority;
  document.querySelectorAll('.task-filter-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  renderTasks();
}

function addNewTask() {
  navigateTo('tasks');
  const title = prompt('Task title:');
  if (!title) return;

  data.tasks.unshift({
    id: Date.now(),
    title,
    project: 'General',
    priority: 'medium',
    due: 'Today',
    done: false,
  });
  renderTasks();
  showToast('Task added!', 'success');
}

function setupTaskDragAndDrop() {
  let dragSrc = null;

  document.getElementById('taskList')?.addEventListener('dragstart', (e) => {
    const item = e.target.closest('.task-item');
    if (item) {
      dragSrc = item;
      setTimeout(() => item.style.opacity = '0.4', 0);
    }
  });

  document.getElementById('taskList')?.addEventListener('dragend', (e) => {
    const item = e.target.closest('.task-item');
    if (item) item.style.opacity = '1';
  });

  document.getElementById('taskList')?.addEventListener('dragover', (e) => {
    e.preventDefault();
    const item = e.target.closest('.task-item');
    if (item && item !== dragSrc) {
      item.style.borderColor = 'var(--accent)';
    }
  });

  document.getElementById('taskList')?.addEventListener('dragleave', (e) => {
    const item = e.target.closest('.task-item');
    if (item) item.style.borderColor = '';
  });

  document.getElementById('taskList')?.addEventListener('drop', (e) => {
    e.preventDefault();
    const item = e.target.closest('.task-item');
    if (item) item.style.borderColor = '';
    showToast('Task reordered', 'info');
  });
}

// ── MINI CALENDAR ─────────────────────────────────────────────
function initMiniCalendar() {
  renderCalendar();
}

function renderCalendar() {
  const cal = document.getElementById('miniCalendar');
  if (!cal) return;

  const now = new Date();
  const year = state.calYear;
  const month = state.calMonth;
  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const dayNames = ['S','M','T','W','T','F','S'];

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  let cells = '';

  // Prev month padding
  for (let i = firstDay - 1; i >= 0; i--) {
    cells += `<div class="cal-day other-month">${daysInPrevMonth - i}</div>`;
  }

  // Current month
  for (let d = 1; d <= daysInMonth; d++) {
    const isToday = d === now.getDate() && month === now.getMonth() && year === now.getFullYear();
    const hasTask = [2,5,8,12,15,18,22].includes(d);
    cells += `<div class="cal-day ${isToday ? 'today' : ''} ${hasTask ? 'has-task' : ''}" onclick="showToast('June ${d}, 2025', 'info')">${d}</div>`;
  }

  // Fill remaining
  const remaining = 42 - (firstDay + daysInMonth);
  for (let i = 1; i <= remaining; i++) {
    cells += `<div class="cal-day other-month">${i}</div>`;
  }

  cal.innerHTML = `
    <div class="cal-header">
      <button class="cal-nav" onclick="changeCalMonth(-1)">‹</button>
      <span class="cal-month">${monthNames[month]} ${year}</span>
      <button class="cal-nav" onclick="changeCalMonth(1)">›</button>
    </div>
    <div class="cal-grid">
      ${dayNames.map(d => `<div class="cal-day-name">${d}</div>`).join('')}
      ${cells}
    </div>
  `;
}

function changeCalMonth(dir) {
  state.calMonth += dir;
  if (state.calMonth > 11) { state.calMonth = 0; state.calYear++; }
  if (state.calMonth < 0) { state.calMonth = 11; state.calYear--; }
  renderCalendar();
}

// ── INVOICES ──────────────────────────────────────────────────
let filteredInvoices = [...data.invoices];

function renderInvoices() {
  const tbody = document.getElementById('invoiceTableBody');
  if (!tbody) return;

  if (filteredInvoices.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:32px;color:var(--text-muted)">No invoices found</td></tr>`;
    return;
  }

  tbody.innerHTML = filteredInvoices.map(inv => `
    <tr>
      <td style="font-weight:600;color:var(--accent)">${inv.id}</td>
      <td>${inv.client}</td>
      <td style="color:var(--text-secondary)">${inv.project}</td>
      <td class="amount">$${inv.amount.toLocaleString()}</td>
      <td style="color:var(--text-secondary)">${inv.due}</td>
      <td><span class="badge badge-${inv.status}">${inv.status}</span></td>
      <td>
        <div style="display:flex;gap:6px">
          <button class="dl-btn" onclick="showToast('Downloading ${inv.id}...','info')">↓ PDF</button>
          <button class="dl-btn" onclick="showToast('${inv.id} sent to ${inv.client}','success')">Send</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function filterInvoices(query) {
  const q = query.toLowerCase();
  filteredInvoices = data.invoices.filter(inv =>
    inv.id.toLowerCase().includes(q) ||
    inv.client.toLowerCase().includes(q) ||
    inv.project.toLowerCase().includes(q)
  );
  renderInvoices();
}

function filterInvoicesByStatus(status, el) {
  document.querySelectorAll('.inv-toolbar .filter-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  filteredInvoices = status === 'all' ? [...data.invoices] : data.invoices.filter(i => i.status === status);
  renderInvoices();
}

function generateInvoice() {
  const client = document.getElementById('invClient')?.value || 'Client';
  showToast(`Invoice generated for ${client}! 📄`, 'success');
  closeAllModals();
}

// ── PAYMENTS ──────────────────────────────────────────────────
function renderPayments() {
  const list = document.getElementById('paymentList');
  if (!list) return;

  list.innerHTML = data.payments.map(p => `
    <div class="payment-item">
      <div class="payment-icon" style="background:var(--bg-secondary)">${p.icon}</div>
      <div class="payment-info">
        <div class="payment-name">${p.name}</div>
        <div class="payment-date">${p.date}</div>
      </div>
      <div class="payment-amount ${p.type}">${p.amount}</div>
    </div>
  `).join('');
}

// ── MEETINGS ──────────────────────────────────────────────────
function renderMeetings() {
  const list = document.getElementById('meetingsList');
  if (!list) return;

  list.innerHTML = data.meetings.map(m => `
    <div class="meeting-item">
      <div class="meeting-time">
        <span class="mtime">${m.time}</span>
        <span class="mam">${m.am}</span>
      </div>
      <div class="meeting-info">
        <div class="meeting-title">${m.title}</div>
        <div class="meeting-client">${m.client}</div>
      </div>
      <span class="meeting-type">${m.type}</span>
    </div>
  `).join('');
}

function scheduleMeeting() {
  showToast('Meeting scheduled!', 'success');
  closeAllModals();
}

// ── ACTIVITY TIMELINE ─────────────────────────────────────────
function renderActivityTimeline() {
  const timeline = document.getElementById('activityTimeline');
  if (!timeline) return;

  timeline.innerHTML = data.activities.map(a => `
    <div class="timeline-item">
      <div class="timeline-dot" style="background:${a.color}">${a.icon}</div>
      <div class="timeline-content">
        <div class="timeline-title">${a.title}</div>
        <div class="timeline-desc">${a.desc}</div>
      </div>
      <span class="timeline-time">${a.time}</span>
    </div>
  `).join('');
}

// ── MODALS ────────────────────────────────────────────────────
function showModal(id) {
  document.getElementById('modalBackdrop').classList.add('open');
  document.getElementById(id).classList.add('open');
}

function closeAllModals() {
  document.getElementById('modalBackdrop').classList.remove('open');
  document.querySelectorAll('.modal').forEach(m => m.classList.remove('open'));
}

function showQuickAdd() {
  showModal('quickAddModal');
}

// ── SETTINGS ─────────────────────────────────────────────────
function showSettings(section, el) {
  document.querySelectorAll('.settings-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.querySelectorAll('.settings-section').forEach(s => s.classList.remove('active'));
  document.getElementById(`settings-${section}`).classList.add('active');
}

// ── TOAST NOTIFICATIONS ───────────────────────────────────────
function showToast(message, type = 'info') {
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  const container = document.getElementById('toastContainer');

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type]}</span>
    <span class="toast-msg">${message}</span>
    <button class="toast-close" onclick="removeToast(this.parentElement)">✕</button>
  `;

  container.appendChild(toast);

  // Auto-remove
  setTimeout(() => removeToast(toast), 4000);
}

function removeToast(toast) {
  if (!toast || !toast.parentElement) return;
  toast.classList.add('removing');
  setTimeout(() => toast.remove(), 300);
}

// ── AI ASSISTANT ──────────────────────────────────────────────
function toggleAIChat() {
  state.aiChatOpen = !state.aiChatOpen;
  document.getElementById('aiChatPanel').classList.toggle('open', state.aiChatOpen);
}

function sendAIMessage() {
  const input = document.getElementById('aiInput');
  const msg = input.value.trim();
  if (!msg) return;

  const body = document.getElementById('aiChatBody');

  // User message
  const userDiv = document.createElement('div');
  userDiv.className = 'ai-user-message';
  userDiv.textContent = msg;
  body.appendChild(userDiv);

  input.value = '';

  // Typing indicator
  const typing = document.createElement('div');
  typing.className = 'ai-reply';
  typing.textContent = '...';
  body.appendChild(typing);
  body.scrollTop = body.scrollHeight;

  // AI response after delay
  setTimeout(() => {
    typing.textContent = aiResponses[Math.floor(Math.random() * aiResponses.length)];
    body.scrollTop = body.scrollHeight;
  }, 1000 + Math.random() * 800);
}

// ── KEYBOARD SHORTCUTS ────────────────────────────────────────
document.addEventListener('keydown', (e) => {
  // Cmd/Ctrl + K — focus search
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault();
    document.getElementById('globalSearch')?.focus();
  }

  // Escape — close modals / panels
  if (e.key === 'Escape') {
    closeAllModals();
    document.getElementById('notifPanel').classList.remove('open');
    if (state.aiChatOpen) toggleAIChat();
  }
});

// ── REAL-TIME PROGRESS SIMULATION ─────────────────────────────
// Simulate occasional live updates
setInterval(() => {
  // Randomly nudge a project's progress
  const activeProjects = data.projects.filter(p => p.status === 'progress');
  if (activeProjects.length && Math.random() > 0.7) {
    const project = activeProjects[Math.floor(Math.random() * activeProjects.length)];
    project.progress = Math.min(100, project.progress + 1);
    // Update if project cards are visible
    if (state.currentPage === 'projects' && state.projectView === 'cards') {
      renderProjects();
    }
  }
}, 8000);

// Periodic notification
setTimeout(() => {
  showToast('📊 Weekly report is ready — 23% revenue increase!', 'info');
}, 5000);

setTimeout(() => {
  showToast('⏰ Meeting in 15 minutes: Brand Kickoff Review', 'warning');
}, 12000);
