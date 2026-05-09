/**
 * storage.js
 * Capa de abstracción para persistencia de datos en localStorage.
 * Usa JSON para serializar/deserializar objetos.
 */

const Storage = {
  /**
   * Guarda un valor en localStorage bajo una clave dada.
   * @param {string} key - Nombre de la clave
   * @param {any} value - Valor a guardar (se convierte a JSON)
   */
  save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error('Error al guardar en localStorage:', e);
    }
  },

  /**
   * Recupera un valor del localStorage.
   * @param {string} key - Nombre de la clave
   * @param {any} fallback - Valor por defecto si la clave no existe
   * @returns {any} El valor guardado, o el fallback
   */
  load(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : fallback;
    } catch (e) {
      console.error('Error al leer de localStorage:', e);
      return fallback;
    }
  },

  /**
   * Elimina una clave del localStorage.
   * @param {string} key - Nombre de la clave a eliminar
   */
  remove(key) {
    localStorage.removeItem(key);
  }
};
