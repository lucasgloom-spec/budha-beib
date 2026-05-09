/**
 * cuentaCorriente.js
 * Lógica de la sección Cuenta Corriente: registrar ingresos y gastos,
 * calcular saldo acumulado y mostrar métricas.
 * Los datos se persisten en localStorage via el módulo Storage.
 */

const CC_KEY = 'budha-movimientos';

// Estado en memoria
let movimientos = [];

/**
 * Inicializa la Cuenta Corriente: carga datos y renderiza.
 */
function initCuentaCorriente() {
  movimientos = Storage.load(CC_KEY, []);

  // Setear fecha de hoy por defecto
  document.getElementById('cc-fecha').valueAsDate = new Date();

  // Evento: guardar movimiento
  document.getElementById('btn-add-mov').addEventListener('click', addMovimiento);
  document.getElementById('cc-monto').addEventListener('keydown', e => {
    if (e.key === 'Enter') addMovimiento();
  });

  renderCC();
}

/**
 * Agrega un nuevo movimiento desde el formulario.
 */
function addMovimiento() {
  const fecha = document.getElementById('cc-fecha').value;
  const tipo  = document.getElementById('cc-tipo').value;
  const desc  = document.getElementById('cc-desc').value.trim();
  const monto = parseFloat(document.getElementById('cc-monto').value);

  if (!fecha || !desc || isNaN(monto) || monto <= 0) return;

  movimientos.push({ id: Date.now(), fecha, tipo, desc, monto });

  // Limpiar formulario
  document.getElementById('cc-desc').value = '';
  document.getElementById('cc-monto').value = '';
  document.getElementById('cc-fecha').valueAsDate = new Date();

  renderCC();
}

/**
 * Elimina un movimiento por su ID.
 * @param {number} id
 */
function deleteMovimiento(id) {
  movimientos = movimientos.filter(m => m.id !== id);
  renderCC();
}

/**
 * Renderiza las métricas y la tabla, y guarda el estado.
 */
function renderCC() {
  // Calcular totales
  let totalIngresos = 0;
  let totalGastos   = 0;

  movimientos.forEach(m => {
    if (m.tipo === 'ingreso') totalIngresos += m.monto;
    else totalGastos += m.monto;
  });

  const saldo = totalIngresos - totalGastos;

  // Actualizar métricas
  document.getElementById('m-ingresos').textContent = formatMoney(totalIngresos);
  document.getElementById('m-gastos').textContent   = formatMoney(totalGastos);

  const saldoEl = document.getElementById('m-saldo');
  saldoEl.textContent = formatMoney(saldo);
  saldoEl.style.color = saldo >= 0 ? 'var(--green)' : 'var(--red)';

  // Renderizar tabla
  renderTabla();

  Storage.save(CC_KEY, movimientos);
}

/**
 * Renderiza las filas de la tabla de movimientos.
 */
function renderTabla() {
  const tbody = document.getElementById('cc-tbody');
  tbody.innerHTML = '';

  if (movimientos.length === 0) {
    tbody.innerHTML = `
      <tr class="empty-row">
        <td colspan="6">Sin movimientos aún. Registrá el primero arriba.</td>
      </tr>
    `;
    return;
  }

  let saldoAcumulado = 0;

  movimientos.forEach(m => {
    saldoAcumulado += m.tipo === 'ingreso' ? m.monto : -m.monto;

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${m.fecha}</td>
      <td><span class="badge ${m.tipo}">${m.tipo === 'ingreso' ? 'Ingreso' : 'Gasto'}</span></td>
      <td>${escapeHtml(m.desc)}</td>
      <td class="amount ${m.tipo === 'ingreso' ? 'pos' : 'neg'}">
        ${m.tipo === 'ingreso' ? '+' : '-'}${formatMoney(m.monto)}
      </td>
      <td class="amount ${saldoAcumulado >= 0 ? 'pos' : 'neg'}">
        ${formatMoney(saldoAcumulado)}
      </td>
      <td>
        <button class="btn danger" data-id="${m.id}">×</button>
      </td>
    `;

    tr.querySelector('.btn.danger').addEventListener('click', () => deleteMovimiento(m.id));
    tbody.appendChild(tr);
  });
}

/**
 * Formatea un número como moneda argentina.
 * @param {number} n
 * @returns {string}
 */
function formatMoney(n) {
  return '$' + Math.round(n).toLocaleString('es-AR');
}

/**
 * Escapa caracteres HTML para evitar XSS.
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
