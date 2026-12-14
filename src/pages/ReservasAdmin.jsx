import { useEffect, useState } from 'react';
import axios from 'axios';
import '../Estilos/ReservasAdmin.css';

// "2026-12-15" -> "mar 15/12"
const formatearFecha = (fecha) =>
  new Date(`${fecha}T12:00:00`).toLocaleDateString('es-UY', { weekday: 'short', day: '2-digit', month: '2-digit' });

function ReservasAdmin() {
  const [reservas, setReservas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const usuarioGuardado = localStorage.getItem('usuario');
  const token = usuarioGuardado ? JSON.parse(usuarioGuardado).token : null;
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    if (!token) {
      setError('Iniciá sesión como administrador para ver las reservas.');
      setCargando(false);
      return;
    }
    axios
      .get('/reservas', { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => setReservas(res.data))
      .catch((err) => setError(err.response?.data?.error || 'Error al obtener las reservas'))
      .finally(() => setCargando(false));
  }, [token]);

  const cancelar = async (reserva) => {
    if (!window.confirm(`¿Cancelar la reserva de ${reserva.nombre} del ${formatearFecha(reserva.fecha)} a las ${reserva.hora}?`)) return;
    try {
      await axios.delete(`/reservas/${reserva.id}`, { headers });
      setReservas((actuales) => actuales.filter((r) => r.id !== reserva.id));
    } catch (err) {
      alert(err.response?.data?.error || 'No se pudo cancelar la reserva');
    }
  };

  if (cargando) return <p className="reservas-admin-estado">Cargando reservas...</p>;
  if (error) return <p className="reservas-admin-estado reservas-admin-error">{error}</p>;

  return (
    <div className="reservas-admin">
      <h2>Reservas</h2>
      <p className="reservas-admin-resumen">
        {reservas.length === 0 ? 'No hay reservas activas.' : `${reservas.length} reservas activas, de la más próxima a la más lejana.`}
      </p>

      <ul className="reservas-admin-lista">
        {reservas.map((r) => (
          <li key={r.id} className="reserva-admin">
            <div className="reserva-admin-cuando">
              <strong>{formatearFecha(r.fecha)}</strong>
              <span>{r.hora} h</span>
            </div>
            <div className="reserva-admin-datos">
              <strong>{r.nombre}</strong>
              <span>{r.servicio}</span>
              <span className="reserva-admin-contacto">{r.telefono} · {r.email}</span>
            </div>
            <button type="button" className="reserva-admin-cancelar" onClick={() => cancelar(r)}>
              Cancelar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ReservasAdmin;
