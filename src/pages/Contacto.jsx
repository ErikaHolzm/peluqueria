import './../Estilos/Contacto.css' 
import { useState } from 'react';
import { Helmet } from 'react-helmet';
import axios from 'axios';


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


  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {
      const response = await axios.post('http://localhost:3001/contacto', formData);
      console.log('Mensaje enviado:', response.data);
      alert('Mensaje enviado con éxito! Gracias por contactarte.');
  
      // Limpiar formulario
      setFormData({
        nombre: '',
        apellido: '',
        celular: '',
        email: '',
        mensaje: '',
        fecha: '',
        hora: '',
        servicio: ''
      });
    } catch (error) {
      console.error('Error enviando mensaje:', error.response?.data || error.message);
      alert('Error al enviar el mensaje, intentá nuevamente.');
    }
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
        <div className="fila-contacto">
          <div className="campo-individual">
            <label>Nombre</label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              required
            />
          </div>

          <div className="campo-individual">
            <label>Apellido</label>
            <input
              type="text"
              name="apellido"
              value={formData.apellido}
              onChange={handleChange}
              required
            />
          </div>
        </div>

          <div className="fila-contacto">
            <div className="campo-individual">
              <label>Celular</label>
              <input
                type="tel"
                name="celular"
                value={formData.celular}
                onChange={handleChange}
                required
              />
            </div>

          <div className="campo-individual">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="campo-contacto-msj">
          <label>Déjanos un mensaje</label>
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

      <div className="mapa-contacto">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3271.2053802246255!2d-54.966024387886804!3d-34.92638577449861!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95751013e38c58a7%3A0xae8b32cc5d157653!2sRb.%20Dr.%20Claudio%20Williman%2C%20Departamento%20de%20Maldonado!5e0!3m2!1ses-419!2suy!4v1754148397401!5m2!1ses-419!2suy"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Mapa ubicación"
        ></iframe>
      </div>      

    </section>
  );
}

export default Contacto;
