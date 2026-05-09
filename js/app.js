/**
 * app.js
 * Punto de entrada principal.
 * Inicializa todos los módulos y maneja la navegación entre pestañas.
 */

document.addEventListener('DOMContentLoaded', () => {

  // ── Fecha en topbar ───────────────────────────────────────────────────────
  const fechaEl = document.getElementById('fecha-top');
  fechaEl.textContent = new Date().toLocaleDateString('es-AR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  // ── Navegación entre pestañas ─────────────────────────────────────────────
  const tabs     = document.querySelectorAll('.tab');
  const sections = document.querySelectorAll('.section');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      tabs.forEach(t => t.classList.remove('active'));
      sections.forEach(s => s.classList.remove('active'));

      tab.classList.add('active');
      document.getElementById('tab-' + target).classList.add('active');
    });
  });

  // ── Inicializar módulos ───────────────────────────────────────────────────
  initKanban();
  initCuentaCorriente();

});
