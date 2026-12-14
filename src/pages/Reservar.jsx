import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useLocation } from 'react-router-dom';
import axios from 'axios';
import '../Estilos/Reservar.css';
import fondo from '../imagenes/servicios/reservas/foto.avif';
import { SERVICIOS, formatearPrecio } from '../datos/servicios';

// Fecha de hoy en formato "2026-12-20", para no permitir elegir días pasados en el calendario
const hoy = () => new Date().toLocaleDateString('en-CA');

// Si hay sesión iniciada, se completan nombre y email
function usuarioGuardado() {
  try {
    return JSON.parse(localStorage.getItem('usuario')) || {};
  } catch {
    return {};
  }
}

function Reservar() {
  const { state } = useLocation();
  const usuario = usuarioGuardado();

  const [nombre, setNombre] = useState(usuario.nombre || '');
  const [email, setEmail] = useState(usuario.email || '');
  const [telefono, setTelefono] = useState('');
  // Si se llega desde "Reservar" de un servicio, ya viene elegido
  const [servicio, setServicio] = useState(state?.servicio || '');
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');
  // Resultado que muestra el cartel: { exito: true } o { exito: false, mensaje }
  const [resultado, setResultado] = useState(null);
  const [horarios, setHorarios] = useState([]);
  const [ocupados, setOcupados] = useState([]);
  const [cargandoHorarios, setCargandoHorarios] = useState(false);
  const [enviando, setEnviando] = useState(false);

  // Al elegir una fecha se piden los horarios ocupados de ese día, para no ofrecerlos
  useEffect(() => {
    setHora('');
    if (!fecha) return;
    setCargandoHorarios(true);
    axios
      .get('/reservas/horarios', { params: { fecha } })
      .then((res) => {
        setHorarios(res.data.horarios);
        setOcupados(res.data.ocupados);
      })
      .catch(() => {
        setHorarios([]);
        setOcupados([]);
      })
      .finally(() => setCargandoHorarios(false));
  }, [fecha]);

  const esDomingo = fecha && new Date(`${fecha}T12:00:00`).getDay() === 0;
  const ahora = new Date().toTimeString().slice(0, 5);
  const yaPaso = (h) => fecha === hoy() && h <= ahora;
  const elegido = SERVICIOS.find((s) => s.nombre === servicio);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEnviando(true);

    try {
      await axios.post('/reservas', { nombre, email, fecha, hora, servicio, telefono });
      setResultado({ exito: true, fecha, hora, servicio });
      setFecha('');
      setServicio('');
    } catch (error) {
      // Antes, con una fecha pasada se mostraba "¡Reserva realizada con éxito!" aunque no se guardaba nada.
      // Ahora se muestra el motivo real que devuelve el servidor.
      setResultado({
        exito: false,
        mensaje: error.response?.data?.error || 'No se pudo guardar la reserva, intentá nuevamente.',
      });
    } finally {
      setEnviando(false);
    }
  };

  const fechaLarga = (f) =>
    new Date(`${f}T12:00:00`).toLocaleDateString('es-UY', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div className="pagina-formulario">
      <Helmet>
        <title>Reservar turno | Corte&Estilo</title>
        <meta name="description" content="Reservá tu turno en línea para tu próximo corte, peinado o color." />
      </Helmet>

      <div className="pagina-formulario-foto" style={{ backgroundImage: `url(${fondo})` }} />

      <div className="pagina-formulario-contenido">
        <div className="pagina-formulario-caja">
          <span className="etiqueta">Reservas</span>
          <h1>Reservá tu turno</h1>
          <p>Lunes a sábado de 9:00 a 18:00. Te mostramos solo los horarios libres.</p>

          <form onSubmit={handleSubmit} className="form-reserva">
            <div className="campo">
              <label htmlFor="servicio">Servicio</label>
              <select id="servicio" value={servicio} onChange={(e) => setServicio(e.target.value)} required>
                <option value="">Elegí un servicio</option>
                {SERVICIOS.map((s) => (
                  <option key={s.nombre} value={s.nombre}>
                    {s.nombre} · {s.duracion} · {formatearPrecio(s.precio)}
                  </option>
                ))}
              </select>
              {elegido && <small className="ayuda-campo">{elegido.descripcion}</small>}
            </div>

            <div className="form-fila">
              <div className="campo">
                <label htmlFor="fecha">Fecha</label>
                <input id="fecha" type="date" value={fecha} min={hoy()} onChange={(e) => setFecha(e.target.value)} required />
              </div>

              <div className="campo">
                <label htmlFor="hora">Hora</label>
                <select
                  id="hora"
                  value={hora}
                  onChange={(e) => setHora(e.target.value)}
                  disabled={!fecha || esDomingo || cargandoHorarios}
                  required
                >
                  <option value="">
                    {!fecha ? 'Elegí la fecha' : cargandoHorarios ? 'Cargando...' : 'Elegí la hora'}
                  </option>
                  {horarios.map((h) => {
                    const ocupado = ocupados.includes(h);
                    return (
                      <option key={h} value={h} disabled={ocupado || yaPaso(h)}>
                        {h}{ocupado ? ' (ocupado)' : ''}
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>
            {esDomingo && <small className="aviso-campo">Los domingos el local está cerrado.</small>}

            <div className="campo">
              <label htmlFor="nombre">Nombre</label>
              <input id="nombre" type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} autoComplete="name" required />
            </div>

            <div className="form-fila">
              <div className="campo">
                <label htmlFor="telefono">Teléfono</label>
                <input id="telefono" type="tel" value={telefono} onChange={(e) => setTelefono(e.target.value)} placeholder="099 123 456" autoComplete="tel" required />
              </div>
              <div className="campo">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
              </div>
            </div>

            <button type="submit" className="boton boton-oscuro form-enviar" disabled={enviando || esDomingo}>
              {enviando ? 'Reservando...' : 'Confirmar reserva'}
            </button>
          </form>
        </div>
      </div>

      {resultado && (
        <div className="modal-fondo" role="dialog" aria-modal="true">
          <div className="modal-caja tarjeta">
            {resultado.exito ? (
              <>
                <h3>¡Reserva confirmada!</h3>
                <p>
                  <strong>{resultado.servicio}</strong> el {fechaLarga(resultado.fecha)} a las {resultado.hora}.
                </p>
                <p>Te esperamos en Avenida Principal 123, Maldonado.</p>
                <Link to="/" className="boton boton-claro" onClick={() => setResultado(null)}>
                  Volver al inicio
                </Link>
              </>
            ) : (
              <>
                <h3>No se pudo reservar</h3>
                <p>{resultado.mensaje}</p>
                <button type="button" className="boton boton-oscuro" onClick={() => setResultado(null)}>
                  Entendido
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Reservar;
