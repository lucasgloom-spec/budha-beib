/**
 * kanban.js
 * Lógica del tablero Kanban: agregar, eliminar y mover tarjetas entre columnas.
 * Los datos se persisten en localStorage via el módulo Storage.
 */

const KANBAN_KEY = 'budha-tasks';

const COLS = ['pendiente', 'en-progreso', 'listo'];

// Estado en memoria
let tasks = [];
let dragId = null;

/**
 * Inicializa el Kanban: carga datos guardados y renderiza.
 */
function initKanban() {
  tasks = Storage.load(KANBAN_KEY, [
    { id: 1, text: 'Revisar correos pendientes', col: 'pendiente' },
    { id: 2, text: 'Estudiar módulo Python del día', col: 'en-progreso' },
    { id: 3, text: 'Configurar dashboard', col: 'listo' }
  ]);

  // Evento: botón agregar tarea principal
  document.getElementById('btn-add-task').addEventListener('click', addTaskFromToolbar);
  document.getElementById('new-task-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') addTaskFromToolbar();
  });

  // Eventos: botones rápidos por columna
  document.querySelectorAll('.quick-btn').forEach(btn => {
    btn.addEventListener('click', () => quickAdd(btn.dataset.col));
  });
  document.querySelectorAll('.quick-input').forEach(inp => {
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter') quickAdd(inp.dataset.col);
    });
  });

  // Eventos: drag & drop en columnas
  COLS.forEach(col => {
    const colEl = document.getElementById('col-' + col);
    colEl.addEventListener('dragover', e => e.preventDefault());
    colEl.addEventListener('drop', e => {
      e.preventDefault();
      if (dragId === null) return;
      const task = tasks.find(t => t.id === dragId);
      if (task) task.col = col;
      dragId = null;
      renderKanban();
    });
  });

  renderKanban();
}

/**
 * Agrega una tarea desde la barra de herramientas principal.
 */
function addTaskFromToolbar() {
  const input = document.getElementById('new-task-input');
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ id: Date.now(), text, col: 'pendiente' });
  input.value = '';
  renderKanban();
}

/**
 * Agrega una tarea rápida directamente a una columna.
 * @param {string} col - Columna destino
 */
function quickAdd(col) {
  const input = document.querySelector(`.quick-input[data-col="${col}"]`);
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ id: Date.now(), text, col });
  input.value = '';
  renderKanban();
}

/**
 * Elimina una tarea por su ID.
 * @param {number} id - ID de la tarea
 */
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  renderKanban();
}

/**
 * Renderiza todas las columnas y guarda el estado.
 */
function renderKanban() {
  COLS.forEach(col => {
    const container = document.getElementById('cards-' + col);
    const items = tasks.filter(t => t.col === col);

    // Actualizar contador
    document.getElementById('cnt-' + col).textContent = items.length;

    // Limpiar y redibujar tarjetas
    container.innerHTML = '';
    items.forEach(task => {
      const card = createCardElement(task);
      container.appendChild(card);
    });
  });

  Storage.save(KANBAN_KEY, tasks);
}

/**
 * Crea el elemento DOM de una tarjeta.
 * @param {Object} task - Objeto de tarea { id, text, col }
 * @returns {HTMLElement}
 */
function createCardElement(task) {
  const card = document.createElement('div');
  card.className = 'kanban-card';
  card.draggable = true;
  card.dataset.id = task.id;

  card.innerHTML = `
    <div class="card-top">
      <span class="card-text">${escapeHtml(task.text)}</span>
      <div class="card-actions">
        <button class="btn danger" data-id="${task.id}">×</button>
      </div>
    </div>
  `;

  // Drag events
  card.addEventListener('dragstart', () => {
    dragId = task.id;
    card.classList.add('dragging');
  });
  card.addEventListener('dragend', () => {
    card.classList.remove('dragging');
  });

  // Delete event
  card.querySelector('.btn.danger').addEventListener('click', () => deleteTask(task.id));

  return card;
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
