// ============================================================
// DASHBOARD.JS — Agenda Prequirúrgica HU
// ============================================================

// ---- State ----
let currentTab = 'agenda';
let filteredPatients = [...PATIENTS];
let selectedPatientId = null;

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  checkAuth();
  initNavbar();
  initFilters();
  initTabs();
  initModals();
  renderSummaryCards();
  renderTable();
  renderPendientes();
});

// ---- Auth Check ----
function checkAuth() {
  const user = sessionStorage.getItem('hu_user');
  if (!user) {
    window.location.href = 'index.html';
    return;
  }
}

// ---- Navbar ----
function initNavbar() {
  const user = JSON.parse(sessionStorage.getItem('hu_user') || '{}');
  document.getElementById('navUserName').textContent = user.fullName || 'Usuario';
  document.getElementById('navUserRole').textContent = user.role || 'Administrativo';

  document.getElementById('logoutBtn').addEventListener('click', () => {
    sessionStorage.removeItem('hu_user');
    window.location.href = 'index.html';
  });
}

// ---- Summary Cards ----
function renderSummaryCards() {
  const total = PATIENTS.length;
  const green = PATIENTS.filter(p => getPatientSemaphore(p) === 'green').length;
  const yellow = PATIENTS.filter(p => getPatientSemaphore(p) === 'yellow').length;
  const red = PATIENTS.filter(p => getPatientSemaphore(p) === 'red').length;

  const container = document.getElementById('summaryCards');
  container.innerHTML = `
    <div class="stat-card stat-card-blue p-4 cursor-pointer hover:ring-2 ring-hu-blue/20" onclick="filterByStatus('all')">
      <div class="flex items-center justify-between mb-2">
        <span class="text-xs text-hu-gray font-medium uppercase tracking-wider">Total</span>
        <div class="w-8 h-8 rounded-lg bg-hu-blue/10 flex items-center justify-center">
          <i class="bi bi-people text-hu-blue text-sm"></i>
        </div>
      </div>
      <p class="text-3xl font-bold text-hu-blue">${total}</p>
      <p class="text-[11px] text-gray-400 mt-1">pacientes programados</p>
    </div>

    <div class="stat-card stat-card-green p-4 cursor-pointer hover:ring-2 ring-emerald-200" onclick="filterByStatus('green')">
      <div class="flex items-center justify-between mb-2">
        <span class="text-xs text-hu-gray font-medium uppercase tracking-wider">Listos</span>
        <div class="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
          <span class="semaphore semaphore-green"></span>
        </div>
      </div>
      <p class="text-3xl font-bold text-emerald-600">${green}</p>
      <p class="text-[11px] text-gray-400 mt-1">todo en orden</p>
    </div>

    <div class="stat-card stat-card-yellow p-4 cursor-pointer hover:ring-2 ring-amber-200" onclick="filterByStatus('yellow')">
      <div class="flex items-center justify-between mb-2">
        <span class="text-xs text-hu-gray font-medium uppercase tracking-wider">En progreso</span>
        <div class="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
          <span class="semaphore semaphore-yellow"></span>
        </div>
      </div>
      <p class="text-3xl font-bold text-amber-600">${yellow}</p>
      <p class="text-[11px] text-gray-400 mt-1">trámites parciales</p>
    </div>

    <div class="stat-card stat-card-red p-4 cursor-pointer hover:ring-2 ring-red-200" onclick="filterByStatus('red')">
      <div class="flex items-center justify-between mb-2">
        <span class="text-xs text-hu-gray font-medium uppercase tracking-wider">Críticos</span>
        <div class="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center">
          <span class="semaphore semaphore-red"></span>
        </div>
      </div>
      <p class="text-3xl font-bold text-red-600">${red}</p>
      <p class="text-[11px] text-gray-400 mt-1">sin avance</p>
    </div>
  `;
}

function filterByStatus(status) {
  document.getElementById('filterStatus').value = status;
  applyFilters();
}

// ---- Filters ----
function initFilters() {
  // Populate surgeon dropdown
  const surgeonSelect = document.getElementById('filterSurgeon');
  SURGEONS.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s;
    opt.textContent = s;
    surgeonSelect.appendChild(opt);
  });

  // Set default date range (today to +14 days)
  const today = new Date();
  const twoWeeks = new Date();
  twoWeeks.setDate(twoWeeks.getDate() + 14);
  document.getElementById('filterDateFrom').value = today.toISOString().split('T')[0];
  document.getElementById('filterDateTo').value = twoWeeks.toISOString().split('T')[0];

  // Add event listeners
  document.getElementById('filterDateFrom').addEventListener('change', applyFilters);
  document.getElementById('filterDateTo').addEventListener('change', applyFilters);
  document.getElementById('filterStatus').addEventListener('change', applyFilters);
  document.getElementById('filterSurgeon').addEventListener('change', applyFilters);
  document.getElementById('filterSearch').addEventListener('input', applyFilters);
}

function applyFilters() {
  const dateFrom = document.getElementById('filterDateFrom').value;
  const dateTo = document.getElementById('filterDateTo').value;
  const status = document.getElementById('filterStatus').value;
  const surgeon = document.getElementById('filterSurgeon').value;
  const search = document.getElementById('filterSearch').value.toLowerCase().trim();

  filteredPatients = PATIENTS.filter(p => {
    // Date filter
    if (dateFrom) {
      const surgeryDate = new Date(p.surgeryDate).toISOString().split('T')[0];
      if (surgeryDate < dateFrom) return false;
    }
    if (dateTo) {
      const surgeryDate = new Date(p.surgeryDate).toISOString().split('T')[0];
      if (surgeryDate > dateTo) return false;
    }

    // Status filter
    if (status !== 'all') {
      if (getPatientSemaphore(p) !== status) return false;
    }

    // Surgeon filter
    if (surgeon !== 'all') {
      if (p.surgeon !== surgeon) return false;
    }

    // Search filter
    if (search) {
      const fullName = `${p.firstName} ${p.lastName}`.toLowerCase();
      if (!fullName.includes(search)) return false;
    }

    return true;
  });

  // Sort by surgery date (closest first)
  filteredPatients.sort((a, b) => new Date(a.surgeryDate) - new Date(b.surgeryDate));

  renderTable();
}

// ---- Tabs ----
function initTabs() {
  document.querySelectorAll('.tab-hu').forEach(tab => {
    tab.addEventListener('click', () => {
      currentTab = tab.dataset.tab;
      document.querySelectorAll('.tab-hu').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      if (currentTab === 'agenda') {
        document.getElementById('agendaTab').classList.remove('hidden');
        document.getElementById('pendientesTab').classList.add('hidden');
      } else {
        document.getElementById('agendaTab').classList.add('hidden');
        document.getElementById('pendientesTab').classList.remove('hidden');
      }
    });
  });
}

// ---- Table Rendering ----
function renderTable() {
  const tbody = document.getElementById('patientsTableBody');
  const empty = document.getElementById('emptyState');
  const tableContainer = document.getElementById('tableContainer');

  if (filteredPatients.length === 0) {
    tableContainer.classList.add('hidden');
    empty.classList.remove('hidden');
    return;
  }

  tableContainer.classList.remove('hidden');
  empty.classList.add('hidden');

  tbody.innerHTML = filteredPatients.map(patient => {
    const semaphore = getPatientSemaphore(patient);
    const completed = getCompletedCount(patient);
    const total = getTotalItems();
    const hasReview = hasItemsInReview(patient);
    const daysUntil = getDaysUntilSurgery(patient.surgeryDate);
    const { day, time } = formatSurgeryDate(patient.surgeryDate);

    const progressPct = Math.round((completed / total) * 100);
    const progressColor = semaphore === 'green' ? 'progress-green' : semaphore === 'yellow' ? 'progress-yellow' : 'progress-red';
    const rowAccent = semaphore === 'red' ? 'row-urgent' : semaphore === 'yellow' ? 'row-warning' : 'row-ok';

    let daysBadge = '';
    if (daysUntil <= 1) {
      daysBadge = `<span class="badge-days badge-days-urgent">${daysUntil <= 0 ? 'HOY' : 'Mañana'}</span>`;
    } else if (daysUntil <= 3) {
      daysBadge = `<span class="badge-days badge-days-urgent">${daysUntil}d</span>`;
    } else if (daysUntil <= 5) {
      daysBadge = `<span class="badge-days badge-days-warning">${daysUntil}d</span>`;
    } else {
      daysBadge = `<span class="badge-days badge-days-ok">${daysUntil}d</span>`;
    }

    return `
      <tr class="${rowAccent} cursor-pointer hover:bg-blue-50/50" onclick="openPatientDetail(${patient.id})">
        <td>
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-full bg-hu-blue/8 flex items-center justify-center shrink-0">
              <span class="text-hu-blue font-semibold text-xs">${patient.firstName[0]}${patient.lastName[0]}</span>
            </div>
            <div>
              <p class="font-medium text-gray-800 text-sm">${patient.lastName}, ${patient.firstName}</p>
              <p class="text-[11px] text-gray-400">${patient.obraSocial} · DNI ${patient.dni}</p>
            </div>
          </div>
        </td>
        <td>
          <p class="text-sm font-medium text-gray-700">${patient.surgeryType}</p>
          <p class="text-[11px] text-gray-400">${day} · ${time}hs</p>
        </td>
        <td>
          <p class="text-sm text-gray-600">${patient.surgeon}</p>
        </td>
        <td class="text-center">
          <div class="flex items-center justify-center gap-2">
            <span class="semaphore semaphore-${semaphore}"></span>
          </div>
        </td>
        <td>
          <div class="flex flex-col items-center gap-1">
            <span class="text-xs font-semibold text-gray-600">${completed}/${total}</span>
            <div class="progress-bar-hu w-16">
              <div class="progress-bar-hu-fill ${progressColor}" style="width: ${progressPct}%"></div>
            </div>
            ${hasReview ? '<span class="badge-review mt-1"><i class="bi bi-eye-fill mr-1"></i>Revisión</span>' : ''}
          </div>
        </td>
        <td class="text-center">
          ${daysBadge}
        </td>
        <td class="text-center">
          <button class="btn-hu-outline text-xs py-1.5 px-3" onclick="event.stopPropagation(); openPatientDetail(${patient.id})">
            <i class="bi bi-eye mr-1"></i>Detalle
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

// ---- Pendientes Tab ----
function renderPendientes() {
  // Collect all items in review across all patients
  let pendingItems = [];
  PATIENTS.forEach(patient => {
    for (const [key, item] of Object.entries(patient.checklist)) {
      if (item.status === ITEM_STATUS.IN_REVIEW) {
        pendingItems.push({
          patientId: patient.id,
          patientName: `${patient.lastName}, ${patient.firstName}`,
          surgeryDate: patient.surgeryDate,
          surgeryType: patient.surgeryType,
          checklistKey: key,
          label: CHECKLIST_LABELS[key],
          icon: CHECKLIST_ICONS[key],
          file: item.file,
          updatedAt: item.updatedAt
        });
      }
    }
  });

  // Sort by surgery date (most urgent first)
  pendingItems.sort((a, b) => new Date(a.surgeryDate) - new Date(b.surgeryDate));

  // Update badge
  document.getElementById('pendingBadgeTab').textContent = pendingItems.length;
  if (pendingItems.length === 0) {
    document.getElementById('pendingBadgeTab').classList.add('hidden');
  } else {
    document.getElementById('pendingBadgeTab').classList.remove('hidden');
  }

  const container = document.getElementById('pendientesContainer');
  const empty = document.getElementById('emptyPendientes');

  if (pendingItems.length === 0) {
    container.classList.add('hidden');
    empty.classList.remove('hidden');
    return;
  }

  container.classList.remove('hidden');
  empty.classList.add('hidden');

  container.innerHTML = pendingItems.map(item => {
    const daysUntil = getDaysUntilSurgery(item.surgeryDate);
    const { day, time } = formatSurgeryDate(item.surgeryDate);

    let urgencyLabel = '';
    if (daysUntil <= 1) urgencyLabel = `<span class="badge-days badge-days-urgent">¡URGENTE!</span>`;
    else if (daysUntil <= 3) urgencyLabel = `<span class="badge-days badge-days-urgent">${daysUntil} días</span>`;
    else if (daysUntil <= 5) urgencyLabel = `<span class="badge-days badge-days-warning">${daysUntil} días</span>`;
    else urgencyLabel = `<span class="badge-days badge-days-ok">${daysUntil} días</span>`;

    return `
      <div class="review-card animate-fade-in-up">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex items-start gap-3">
            <div class="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center shrink-0 border border-amber-200">
              <i class="bi ${item.icon} text-amber-600"></i>
            </div>
            <div>
              <p class="font-semibold text-gray-800 text-sm">${item.label}</p>
              <p class="text-xs text-gray-500 mt-0.5">
                <span class="font-medium text-gray-700">${item.patientName}</span> · ${item.surgeryType}
              </p>
              <p class="text-[11px] text-gray-400 mt-0.5">
                <i class="bi bi-calendar3 mr-1"></i>Cirugía: ${day} ${time}hs · ${urgencyLabel}
              </p>
              ${item.file ? `<p class="text-[11px] text-hu-blue mt-1"><i class="bi bi-paperclip mr-1"></i>${item.file}</p>` : ''}
            </div>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button class="btn-approve" onclick="approveItemFromPendientes(${item.patientId}, '${item.checklistKey}')">
              <i class="bi bi-check-lg mr-1"></i>Aprobar
            </button>
            <button class="btn-reject" onclick="rejectItemFromPendientes(${item.patientId}, '${item.checklistKey}')">
              <i class="bi bi-x-lg mr-1"></i>Rechazar
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function approveItemFromPendientes(patientId, key) {
  const patient = PATIENTS.find(p => p.id === patientId);
  if (!patient) return;

  const user = JSON.parse(sessionStorage.getItem('hu_user') || '{}');
  patient.checklist[key].status = ITEM_STATUS.VERIFIED;
  patient.checklist[key].verifiedBy = user.fullName || 'Admin';
  patient.checklist[key].updatedAt = new Date().toISOString();

  patient.log.push({
    action: `${CHECKLIST_LABELS[key]} aprobado`,
    user: user.fullName || 'Admin',
    date: new Date().toISOString()
  });

  showToast(`${CHECKLIST_LABELS[key]} aprobado para ${patient.firstName} ${patient.lastName}`, 'success');
  renderSummaryCards();
  applyFilters();
  renderPendientes();

  // If detail modal is open for this patient, refresh it
  if (selectedPatientId === patientId) {
    renderPatientDetail(patient);
  }
}

function rejectItemFromPendientes(patientId, key) {
  const patient = PATIENTS.find(p => p.id === patientId);
  if (!patient) return;

  const user = JSON.parse(sessionStorage.getItem('hu_user') || '{}');
  patient.checklist[key].status = ITEM_STATUS.REJECTED;
  patient.checklist[key].verifiedBy = user.fullName || 'Admin';
  patient.checklist[key].updatedAt = new Date().toISOString();

  patient.log.push({
    action: `${CHECKLIST_LABELS[key]} rechazado — debe resubir`,
    user: user.fullName || 'Admin',
    date: new Date().toISOString()
  });

  showToast(`${CHECKLIST_LABELS[key]} rechazado para ${patient.firstName} ${patient.lastName}`, 'error');
  renderSummaryCards();
  applyFilters();
  renderPendientes();

  if (selectedPatientId === patientId) {
    renderPatientDetail(patient);
  }
}

// ---- Patient Detail Modal ----
function openPatientDetail(patientId) {
  const patient = PATIENTS.find(p => p.id === patientId);
  if (!patient) return;

  selectedPatientId = patientId;
  const modal = document.getElementById('patientModal');
  const panel = document.getElementById('modalPanel');

  modal.classList.remove('hidden');
  setTimeout(() => {
    panel.classList.remove('translate-x-full');
    panel.classList.add('translate-x-0');
  }, 10);

  renderPatientDetail(patient);
}

function renderPatientDetail(patient) {
  // Header
  document.getElementById('modalPatientName').textContent = `${patient.firstName} ${patient.lastName}`;
  document.getElementById('modalPatientInfo').textContent = `DNI ${patient.dni} · ${patient.obraSocial}`;

  const semaphore = getPatientSemaphore(patient);
  const completed = getCompletedCount(patient);
  const total = getTotalItems();
  const daysUntil = getDaysUntilSurgery(patient.surgeryDate);
  const { day, time } = formatSurgeryDate(patient.surgeryDate);

  const body = document.getElementById('modalBody');
  body.innerHTML = `
    <!-- Patient Info -->
    <div class="bg-gray-50 rounded-xl p-4 border border-gray-100">
      <div class="grid grid-cols-2 gap-4">
        <div>
          <p class="text-[11px] text-gray-400 uppercase tracking-wider font-medium">Cirugía</p>
          <p class="text-sm font-semibold text-gray-800 mt-0.5">${patient.surgeryType}</p>
        </div>
        <div>
          <p class="text-[11px] text-gray-400 uppercase tracking-wider font-medium">Fecha</p>
          <p class="text-sm font-semibold text-gray-800 mt-0.5">${day} · ${time}hs</p>
        </div>
        <div>
          <p class="text-[11px] text-gray-400 uppercase tracking-wider font-medium">Cirujano</p>
          <p class="text-sm text-gray-700 mt-0.5">${patient.surgeon}</p>
        </div>
        <div>
          <p class="text-[11px] text-gray-400 uppercase tracking-wider font-medium">Quirófano</p>
          <p class="text-sm text-gray-700 mt-0.5">${patient.operatingRoom}</p>
        </div>
        <div>
          <p class="text-[11px] text-gray-400 uppercase tracking-wider font-medium">Teléfono</p>
          <p class="text-sm text-gray-700 mt-0.5">${patient.phone}</p>
        </div>
        <div>
          <p class="text-[11px] text-gray-400 uppercase tracking-wider font-medium">Email</p>
          <p class="text-sm text-gray-700 mt-0.5">${patient.email}</p>
        </div>
      </div>
    </div>

    <!-- Semaphore summary -->
    <div class="flex items-center justify-between bg-white rounded-xl p-4 border ${
      semaphore === 'green' ? 'border-emerald-200 bg-emerald-50/50' :
      semaphore === 'yellow' ? 'border-amber-200 bg-amber-50/50' :
      'border-red-200 bg-red-50/50'
    }">
      <div class="flex items-center gap-3">
        <span class="semaphore semaphore-lg semaphore-${semaphore}"></span>
        <div>
          <p class="font-semibold text-sm ${
            semaphore === 'green' ? 'text-emerald-700' :
            semaphore === 'yellow' ? 'text-amber-700' :
            'text-red-700'
          }">
            ${semaphore === 'green' ? 'Listo para operar' :
              semaphore === 'yellow' ? 'En progreso — faltan trámites' :
              'Crítico — sin avance significativo'}
          </p>
          <p class="text-xs text-gray-500">${completed}/${total} ítems completados · Faltan ${daysUntil} día${daysUntil !== 1 ? 's' : ''}</p>
        </div>
      </div>
      ${semaphore !== 'green' ? `
        <button class="btn-gold text-xs py-2 px-3" onclick="openReschedule(${patient.id})">
          <i class="bi bi-calendar-event mr-1"></i>Reprogramar
        </button>
      ` : ''}
    </div>

    <!-- Checklist -->
    <div>
      <h3 class="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
        <i class="bi bi-list-check text-hu-gold"></i>
        Checklist Prequirúrgico
      </h3>
      <div class="space-y-2">
        ${Object.entries(patient.checklist).map(([key, item]) => {
          const statusLabel = getStatusLabel(item.status);
          const badgeClasses = getStatusBadgeClasses(item.status);
          const icon = CHECKLIST_ICONS[key];
          const itemClass = item.status === ITEM_STATUS.VERIFIED ? 'checklist-item-verified' :
                           item.status === ITEM_STATUS.IN_REVIEW ? 'checklist-item-review' :
                           item.status === ITEM_STATUS.REJECTED ? 'checklist-item-rejected' : '';

          let statusIcon = '';
          if (item.status === ITEM_STATUS.VERIFIED) statusIcon = '<i class="bi bi-check-circle-fill text-emerald-500"></i>';
          else if (item.status === ITEM_STATUS.IN_REVIEW) statusIcon = '<i class="bi bi-clock-fill text-amber-500"></i>';
          else if (item.status === ITEM_STATUS.REJECTED) statusIcon = '<i class="bi bi-x-circle-fill text-red-500"></i>';
          else statusIcon = '<i class="bi bi-circle text-gray-300"></i>';

          return `
            <div class="checklist-item ${itemClass}">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                  ${statusIcon}
                  <div>
                    <p class="text-sm font-medium text-gray-700">
                      <i class="bi ${icon} mr-1 text-hu-gray opacity-50"></i>
                      ${CHECKLIST_LABELS[key]}
                    </p>
                    ${item.verifiedBy ? `<p class="text-[11px] text-gray-400 mt-0.5">Verificado por ${item.verifiedBy} · ${formatDate(item.updatedAt)}</p>` : ''}
                    ${item.file ? `<p class="text-[11px] text-hu-blue mt-0.5"><i class="bi bi-paperclip mr-1"></i>${item.file}</p>` : ''}
                  </div>
                </div>
                <div class="flex items-center gap-2">
                  <span class="text-[11px] font-medium px-2 py-0.5 rounded-md ${badgeClasses}">${statusLabel}</span>
                  ${item.status === ITEM_STATUS.IN_REVIEW ? `
                    <button class="btn-approve text-[11px] py-1 px-2" onclick="approveItem(${patient.id}, '${key}')">
                      <i class="bi bi-check-lg"></i>
                    </button>
                    <button class="btn-reject text-[11px] py-1 px-2" onclick="rejectItem(${patient.id}, '${key}')">
                      <i class="bi bi-x-lg"></i>
                    </button>
                  ` : ''}
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <!-- Log / Timeline -->
    <div>
      <h3 class="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
        <i class="bi bi-clock-history text-hu-gold"></i>
        Historial de actividad
      </h3>
      <div class="pl-2">
        ${patient.log.slice().reverse().map(entry => `
          <div class="log-item">
            <p class="text-sm text-gray-700">${entry.action}</p>
            <p class="text-[11px] text-gray-400 mt-0.5">
              <i class="bi bi-person mr-1"></i>${entry.user} · ${formatDateTime(entry.date)}
            </p>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function approveItem(patientId, key) {
  approveItemFromPendientes(patientId, key);
}

function rejectItem(patientId, key) {
  rejectItemFromPendientes(patientId, key);
}

// ---- Close Patient Modal ----
function closePatientModal() {
  const modal = document.getElementById('patientModal');
  const panel = document.getElementById('modalPanel');

  panel.classList.remove('translate-x-0');
  panel.classList.add('translate-x-full');

  setTimeout(() => {
    modal.classList.add('hidden');
    selectedPatientId = null;
  }, 300);
}

// ---- Modals Init ----
function initModals() {
  // Patient detail modal
  document.getElementById('closeModal').addEventListener('click', closePatientModal);
  document.getElementById('modalBackdrop').addEventListener('click', closePatientModal);

  // New surgery modal
  document.getElementById('btnNewSurgery').addEventListener('click', openNewSurgeryModal);
  document.getElementById('closeNewSurgery').addEventListener('click', closeNewSurgeryModal);
  document.getElementById('cancelNewSurgery').addEventListener('click', closeNewSurgeryModal);
  document.getElementById('newSurgeryBackdrop').addEventListener('click', closeNewSurgeryModal);
  document.getElementById('newSurgeryForm').addEventListener('submit', handleNewSurgery);

  // Populate new surgery dropdowns
  const surgeonSelect = document.getElementById('newSurgeon');
  SURGEONS.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s;
    opt.textContent = s;
    surgeonSelect.appendChild(opt);
  });

  const obraSelect = document.getElementById('newObraSocial');
  OBRAS_SOCIALES.forEach(o => {
    const opt = document.createElement('option');
    opt.value = o;
    opt.textContent = o;
    obraSelect.appendChild(opt);
  });

  // Reschedule modal
  document.getElementById('cancelReschedule').addEventListener('click', closeRescheduleModal);
  document.getElementById('rescheduleBackdrop').addEventListener('click', closeRescheduleModal);
  document.getElementById('rescheduleForm').addEventListener('submit', handleReschedule);

  // ESC key closes modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!document.getElementById('rescheduleModal').classList.contains('hidden')) {
        closeRescheduleModal();
      } else if (!document.getElementById('newSurgeryModal').classList.contains('hidden')) {
        closeNewSurgeryModal();
      } else if (!document.getElementById('patientModal').classList.contains('hidden')) {
        closePatientModal();
      }
    }
  });
}

// ---- New Surgery Modal ----
function openNewSurgeryModal() {
  const modal = document.getElementById('newSurgeryModal');
  const panel = document.getElementById('newSurgeryPanel');
  modal.classList.remove('hidden');
  setTimeout(() => {
    panel.classList.remove('scale-95', 'opacity-0');
    panel.classList.add('scale-100', 'opacity-100');
  }, 10);
}

function closeNewSurgeryModal() {
  const modal = document.getElementById('newSurgeryModal');
  const panel = document.getElementById('newSurgeryPanel');
  panel.classList.remove('scale-100', 'opacity-100');
  panel.classList.add('scale-95', 'opacity-0');
  setTimeout(() => modal.classList.add('hidden'), 300);
}

function handleNewSurgery(e) {
  e.preventDefault();

  const user = JSON.parse(sessionStorage.getItem('hu_user') || '{}');
  const newPatient = {
    id: PATIENTS.length + 1 + Math.floor(Math.random() * 1000),
    firstName: document.getElementById('newFirstName').value.trim(),
    lastName: document.getElementById('newLastName').value.trim(),
    dni: document.getElementById('newDni').value.trim(),
    obraSocial: document.getElementById('newObraSocial').value,
    phone: document.getElementById('newPhone').value.trim() || '—',
    email: '—',
    surgeryDate: new Date(document.getElementById('newSurgeryDate').value).toISOString(),
    surgeryType: document.getElementById('newSurgeryType').value.trim(),
    surgeon: document.getElementById('newSurgeon').value,
    operatingRoom: document.getElementById('newOperatingRoom').value.trim() || 'Por asignar',
    checklist: {
      bloodWork: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null },
      preAnesthetic: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null },
      surgicalRisk: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null },
      socialWorkAuth: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null },
      feesPaid: { status: ITEM_STATUS.PENDING, file: null, updatedAt: null, verifiedBy: null }
    },
    log: [
      { action: 'Cirugía programada', user: user.fullName || 'Admin', date: new Date().toISOString() }
    ]
  };

  PATIENTS.push(newPatient);
  closeNewSurgeryModal();
  document.getElementById('newSurgeryForm').reset();

  showToast(`Cirugía programada para ${newPatient.firstName} ${newPatient.lastName}`, 'success');
  renderSummaryCards();
  applyFilters();
  renderPendientes();
}

// ---- Reschedule Modal ----
let reschedulePatientId = null;

function openReschedule(patientId) {
  reschedulePatientId = patientId;
  const patient = PATIENTS.find(p => p.id === patientId);
  if (!patient) return;

  document.getElementById('rescheduleInfo').textContent =
    `Reprogramar cirugía de ${patient.firstName} ${patient.lastName} (${patient.surgeryType})`;

  const modal = document.getElementById('rescheduleModal');
  const panel = document.getElementById('reschedulePanel');
  modal.classList.remove('hidden');
  setTimeout(() => {
    panel.classList.remove('scale-95', 'opacity-0');
    panel.classList.add('scale-100', 'opacity-100');
  }, 10);
}

function closeRescheduleModal() {
  const modal = document.getElementById('rescheduleModal');
  const panel = document.getElementById('reschedulePanel');
  panel.classList.remove('scale-100', 'opacity-100');
  panel.classList.add('scale-95', 'opacity-0');
  setTimeout(() => modal.classList.add('hidden'), 300);
  reschedulePatientId = null;
}

function handleReschedule(e) {
  e.preventDefault();
  if (!reschedulePatientId) return;

  const patient = PATIENTS.find(p => p.id === reschedulePatientId);
  if (!patient) return;

  const user = JSON.parse(sessionStorage.getItem('hu_user') || '{}');
  const newDate = document.getElementById('rescheduleDate').value;
  const reason = document.getElementById('rescheduleReason').value.trim();

  const oldDate = formatDateTime(patient.surgeryDate);
  patient.surgeryDate = new Date(newDate).toISOString();

  patient.log.push({
    action: `Cirugía reprogramada de ${oldDate} a ${formatDateTime(patient.surgeryDate)}${reason ? ` — Motivo: ${reason}` : ''}`,
    user: user.fullName || 'Admin',
    date: new Date().toISOString()
  });

  closeRescheduleModal();
  document.getElementById('rescheduleForm').reset();

  showToast(`Cirugía reprogramada para ${patient.firstName} ${patient.lastName}`, 'success');
  renderSummaryCards();
  applyFilters();
  renderPendientes();

  if (selectedPatientId === reschedulePatientId) {
    renderPatientDetail(patient);
  }
}

// ---- Toast ----
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  const icon = document.getElementById('toastIcon');
  const msg = document.getElementById('toastMessage');

  msg.textContent = message;
  toast.className = 'toast-hu';

  if (type === 'success') {
    toast.classList.add('toast-hu-success');
    icon.className = 'bi bi-check-circle-fill';
  } else {
    toast.classList.add('toast-hu-error');
    icon.className = 'bi bi-exclamation-circle-fill';
  }

  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => toast.classList.remove('show'), 3500);
}
