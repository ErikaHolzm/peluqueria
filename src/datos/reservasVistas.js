// Recuerda (en este navegador) cuál fue la última reserva que vio el administrador,
// para marcar las nuevas y mostrar el contador en el menú.
const CLAVE = 'ultimaReservaVista';
export const EVENTO_RESERVAS_VISTAS = 'reservas-vistas';

export function ultimaReservaVista() {
  try {
    return Number(localStorage.getItem(CLAVE)) || 0;
  } catch {
    return 0;
  }
}

export function marcarReservasVistas(reservas) {
  const mayor = Math.max(ultimaReservaVista(), ...reservas.map((r) => r.id));
  try {
    localStorage.setItem(CLAVE, String(mayor));
  } catch {
    // sin almacenamiento disponible: el contador simplemente no se guarda
  }
  // Avisa al menú para que actualice el contador
  window.dispatchEvent(new Event(EVENTO_RESERVAS_VISTAS));
}

export function contarNuevas(reservas) {
  const ultima = ultimaReservaVista();
  return reservas.filter((r) => r.id > ultima).length;
}
