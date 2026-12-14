import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import '../Estilos/Reservar.css';
import fondo from '../imagenes/servicios/reservas/foto.avif';
import axios from 'axios';

// Fecha de hoy en formato "2026-12-20", para no permitir elegir días pasados en el calendario
const hoy = () => new Date().toLocaleDateString('en-CA');

function Reservar() {
  const [nombre, setNombre] = useState('');
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');
  const [servicio, setServicio] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  // Resultado que muestra el cartel: { exito: true } o { exito: false, mensaje }
  const [resultado, setResultado] = useState(null);
  const [horarios, setHorarios] = useState([]);
  const [ocupados, setOcupados] = useState([]);
  const [enviando, setEnviando] = useState(false);

  // Al elegir una fecha se piden los horarios ocupados de ese día, para no ofrecerlos
  useEffect(() => {
    setHora('');
    if (!fecha) return;
    axios
      .get('/reservas/horarios', { params: { fecha } })
      .then((res) => {
        setHorarios(res.data.horarios);
        setOcupados(res.data.ocupados);
      })
      .catch(() => {
        setHorarios([]);
        setOcupados([]);
      });
  }, [fecha]);

  const esDomingo = fecha && new Date(`${fecha}T12:00:00`).getDay() === 0;
  const ahora = new Date().toTimeString().slice(0, 5);
  const yaPaso = (h) => fecha === hoy() && h <= ahora;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEnviando(true);

    try {
      await axios.post('/reservas', { nombre, email, fecha, hora, servicio, telefono });
      setResultado({ exito: true });
      setNombre('');
      setEmail('');
      setTelefono('');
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

  return (
    <div
      className="contenedor-general"
      style={{
        backgroundImage: `url(${fondo})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh',
        paddingTop: '2rem',
        paddingBottom: '2rem',
      }}
    >
      <div className='contenedor-reservas'>
        <Helmet>
          <title>Reservar | Peluquería Erika</title>
          <meta name="description" content="Reservá tu cita en línea para tu próximo corte, peinado o color." />
        </Helmet>

        <h2>Formulario de Reserva</h2>

        <form onSubmit={handleSubmit} className="formulario-reserva">
          <div className="campo-formulario">
            <label>Nombre:</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>
          <div className="campo-formulario">
            <label>Telefono:</label>
            <input
              type="tel"
              id='telefono'
              name='telefono'
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
              required
            />
          </div>
          <div className="campo-formulario">
            <label>Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="campo-formulario">
            <label>Fecha:</label>
            <input
              type="date"
              value={fecha}
              min={hoy()}
              onChange={(e) => setFecha(e.target.value)}
              required
            />
            {esDomingo && <small className="aviso-campo">Los domingos el local está cerrado.</small>}
          </div>

          <div className="campo-formulario">
            <label>Hora:</label>
            <select
              value={hora}
              onChange={(e) => setHora(e.target.value)}
              disabled={!fecha || esDomingo}
              required
            >
              <option value="">{fecha ? 'Seleccionar...' : 'Elegí primero la fecha'}</option>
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

          <div className="campo-formulario">
            <label>Servicio:</label>
            <select
              value={servicio}
              onChange={(e) => setServicio(e.target.value)}
              required
            >
              <option value="">Seleccionar...</option>
              <option value="Corte">Corte</option>
              <option value="Peinado">Peinado</option>
              <option value="Coloración">Coloración</option>
            </select>
          </div>

          <button type="submit" className="boton-reservar" disabled={enviando || esDomingo}>
            {enviando ? 'Reservando...' : 'Reservar'}
          </button>
        </form>

        {resultado && (
          <div className="modal-fondo">
            <div className="modal-contenido">
              {resultado.exito ? (
                <>
                  <h3>¡Reserva realizada con éxito!</h3>
                  <div className='contenedor-parrafos'>
                    <p>La dirección de la peluquería es:</p>
                    <p><strong>Calle Falsa 123, Maldonado</strong></p>
                  </div>
                </>
              ) : (
                <>
                  <h3>No se pudo reservar</h3>
                  <p>{resultado.mensaje}</p>
                </>
              )}
              <button onClick={() => setResultado(null)}>Cerrar</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Reservar;

