import { useState } from 'react';
import { Helmet } from 'react-helmet';
import '../Estilos/Reservar.css';
import fondo from '../imagenes/servicios/reservas/foto.avif';
import axios from 'axios';

function Reservar() {
  const [nombre, setNombre] = useState('');
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');
  const [servicio, setServicio] = useState('');
  const [modalAbierto, setModalAbierto] = useState(false);
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');


  const handleSubmit = async (e) => {
    e.preventDefault();
  
    const hoy = new Date();
    const fechaSeleccionada = new Date(fecha);
  
    if (fechaSeleccionada < hoy.setHours(0, 0, 0, 0)) {
      setModalAbierto(true);
      return;
    }
  
    const reserva = {
      nombre,
      email, 
      fecha,
      hora,
      servicio,
      telefono
    };
  
    try {
      const response = await axios.post('http://localhost:3001/reservas', reserva);
      console.log('Reserva guardada:', response.data);
      setModalAbierto(true);
    } catch (error) {
      console.error('Error guardando la reserva:', error.response?.data || error.message);
      alert('Error al guardar la reserva, intentá nuevamente.');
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
              onChange={(e) => setFecha(e.target.value)}
              required
            />
          </div>

          <div className="campo-formulario">
            <label>Hora:</label>
            <input
              type="time"
              value={hora}
              onChange={(e) => setHora(e.target.value)}
              required
            />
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

          <button type="submit" className="boton-reservar">Reservar</button>
        </form>

        {modalAbierto && (
          <div className="modal-fondo">
            <div className="modal-contenido">
              <h3>¡Reserva realizada con éxito!</h3>
              <div className='contenedor-parrafos'>
                <p>La dirección de la peluquería es:</p>
                <p><strong>Calle Falsa 123, Maldonado</strong></p>
              </div>
              <button onClick={() => setModalAbierto(false)}>Cerrar</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Reservar;

