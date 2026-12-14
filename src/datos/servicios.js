// Lista única de servicios: la usan el inicio, la página de servicios y el formulario de reserva.
// Antes cada pantalla tenía su propia lista y no coincidían (el formulario ofrecía 3 de los 6 servicios).
// Los nombres tienen que coincidir con los que acepta el backend.
export const SERVICIOS = [
  { nombre: 'Corte', duracion: '45 min', precio: 700, descripcion: 'Corte personalizado según tu tipo de cabello y estilo.' },
  { nombre: 'Corte y secado', duracion: '1 h', precio: 950, descripcion: 'Corte con lavado y secado con brushing.' },
  { nombre: 'Lavado y secado', duracion: '45 min', precio: 600, descripcion: 'Lavado con productos profesionales y brushing.' },
  { nombre: 'Peinado', duracion: '1 h', precio: 900, descripcion: 'Recogidos y ondas para eventos y ocasiones especiales.' },
  { nombre: 'Coloración', duracion: '2 h', precio: 1800, descripcion: 'Color completo, cobertura de canas o cambio de tono.' },
  { nombre: 'Luces', duracion: '2 h 30 min', precio: 2400, descripcion: 'Mechas y balayage para iluminar con un resultado natural.' },
  { nombre: 'Peinado de novia', duracion: '1 h 30 min', precio: 2500, descripcion: 'Prueba previa y peinado el día de la boda.' },
];

export const formatearPrecio = (precio) => `$${precio.toLocaleString('es-UY')}`;
