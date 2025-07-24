import { useState } from 'react';
import { Helmet } from 'react-helmet';
import '../Estilos/Reservar.css';

function Reservar() {
  const [nombre, setNombre] = useState('');
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');
  const [servicio, setServicio] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const reserva = {
      nombre,
      fecha,
      hora,
      servicio,
    };

    console.log('Reserva realizada:', reserva);
    alert('¡Reserva realizada con éxito!');
  };

  return (
    <div>
      <Helmet>
        <title>Reservar | Peluquería Erika</title>
        <meta name="description" content="Reservá tu cita en línea para tu próximo corte, peinado o color." />
      </Helmet>

      <h2>Formulario de Reserva</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nombre:</label><br />
          <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
        </div>

        <div>
          <label>Fecha:</label><br />
          <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} required />
        </div>

        <div>
          <label>Hora:</label><br />
          <input type="time" value={hora} onChange={(e) => setHora(e.target.value)} required />
        </div>

        <div>
          <label>Servicio:</label><br />
          <select value={servicio} onChange={(e) => setServicio(e.target.value)} required>
            <option value="">Seleccionar...</option>
            <option value="Corte">Corte</option>
            <option value="Peinado">Peinado</option>
            <option value="Coloración">Coloración</option>
          </select>
        </div>

        <button type="submit">Reservar</button>
      </form>
    </div>
  );
}

export default Reservar;
