import './../Estilos/Contacto.css' 
import { useState } from 'react';
import { Helmet } from 'react-helmet';


function Contacto() {

  const [formData, setFormData] = useState({
    nombre: '',
    fecha: '',
    hora: '',
    servicio: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Datos enviados:', formData);
    // acá va la lógica para enviar al backend
  };

  return (
    <section className="seccion-contacto">
      <Helmet>
        <title>Contacto | Peluquería Erika</title>
        <meta name="description" content="Contactá con Peluquería Erika: teléfono, email, horario y dirección. Estamos para vos en Maldonado." />
        <meta name="keywords" content="contacto, peluquería, teléfono, email, horario, dirección, Maldonado" />
      </Helmet>

      <h1 className="titulo-contacto">Contacto</h1>
      <p className="descripcion-contacto">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam. Nemo enim ipsam voluptatem quia voluptas.
      </p>

      <div className="contenedor-grande-contacto">
        <div className="contenedor-cajas-contacto">
          <div className="caja-contacto">
            <h2>Teléfono & Email</h2>
            <p>📞 099 123 456</p>
            <p>✉️ contacto@pelu.com</p>
          </div>

          <div className="caja-contacto1">
            <h2>Horario laboral</h2>
            <p>Lunes a Sábado</p>
            <p>9:00 a 18:00 hs</p>
          </div>

          <div className="caja-contacto">
            <h2>Dirección</h2>
            <p>Avenida Principal 123</p>
            <p>Maldonado, Uruguay</p>
          </div>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="formulario-contacto">
        <div className="campo-contacto">
          <label>Nombre:</label>
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
          />
        </div>

        <div className="campo-contacto">
          <label>Apellido:</label>
          <input
            type="text"
            name="apellido"
            value={formData.apellido}
            onChange={handleChange}
            required
          />
        </div>

        <div className="campo-contacto">
          <label>Celular:</label>
          <input
            type="tel"
            name="celular"
            value={formData.celular}
            onChange={handleChange}
            required
          />
        </div>

        <div className="campo-contacto">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="campo-contacto">
          <label>Mensaje:</label>
          <textarea
            name="mensaje"
            value={formData.mensaje}
            onChange={handleChange}
            rows="5"
            required
          />
        </div>

        <button type="submit" className="boton-contacto">Enviar</button>
      </form>
    </section>
  );
}

export default Contacto;
