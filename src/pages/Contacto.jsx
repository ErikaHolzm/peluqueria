import { useState } from 'react';
import { Helmet } from 'react-helmet';
import { FaPhoneAlt, FaRegEnvelope, FaRegClock, FaMapMarkerAlt } from 'react-icons/fa';
import axios from 'axios';
import '../Estilos/Contacto.css';

const VACIO = { nombre: '', email: '', mensaje: '' };

function Contacto() {
  // Antes el estado empezaba con otros campos (fecha, hora, servicio) y los del formulario quedaban sin valor inicial
  const [datos, setDatos] = useState(VACIO);
  const [estado, setEstado] = useState(null); // { tipo: 'exito' | 'error', texto }
  const [enviando, setEnviando] = useState(false);

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setEstado(null);
    try {
      await axios.post('/contacto', datos);
      setDatos(VACIO);
      setEstado({ tipo: 'exito', texto: '¡Gracias! Recibimos tu mensaje y te respondemos a la brevedad.' });
    } catch (error) {
      setEstado({ tipo: 'error', texto: error.response?.data?.error || 'No se pudo enviar el mensaje, intentá nuevamente.' });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <>
      <section className="seccion">
        <Helmet>
          <title>Contacto | Corte&Estilo</title>
          <meta name="description" content="Teléfono, email, horario y dirección de Corte&Estilo, peluquería en Maldonado." />
        </Helmet>

        <div className="contenedor contacto">
          <div>
            <span className="etiqueta">Contacto</span>
            <h1 className="titulo-seccion">Hablemos</h1>
            <p className="texto-seccion">¿Tenés una consulta sobre un servicio o un evento? Escribinos o pasá por el salón.</p>

            <ul className="contacto-datos">
              <li><FaPhoneAlt /><div><strong>Teléfono</strong><a href="tel:+59899123456">099 123 456</a></div></li>
              <li><FaRegEnvelope /><div><strong>Email</strong><a href="mailto:contacto@corteyestilo.com">contacto@corteyestilo.com</a></div></li>
              <li><FaRegClock /><div><strong>Horario</strong><span>Lunes a sábado, 9:00 a 18:00</span></div></li>
              <li><FaMapMarkerAlt /><div><strong>Dirección</strong><span>Avenida Principal 123, Maldonado</span></div></li>
            </ul>
          </div>

          <form onSubmit={enviar} className="contacto-form tarjeta">
            <div className="campo">
              <label htmlFor="c-nombre">Nombre</label>
              <input id="c-nombre" name="nombre" value={datos.nombre} onChange={cambiar} autoComplete="name" required />
            </div>
            <div className="campo">
              <label htmlFor="c-email">Email</label>
              <input id="c-email" name="email" type="email" value={datos.email} onChange={cambiar} autoComplete="email" required />
            </div>
            <div className="campo">
              <label htmlFor="c-mensaje">Mensaje</label>
              <textarea id="c-mensaje" name="mensaje" rows="5" value={datos.mensaje} onChange={cambiar} minLength={10} required />
            </div>

            {estado && <p className={`contacto-estado ${estado.tipo}`}>{estado.texto}</p>}

            <button type="submit" className="boton boton-oscuro" disabled={enviando}>
              {enviando ? 'Enviando...' : 'Enviar mensaje'}
            </button>
          </form>
        </div>
      </section>

      <div className="contacto-mapa">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3271.2053802246255!2d-54.966024387886804!3d-34.92638577449861!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95751013e38c58a7%3A0xae8b32cc5d157653!2sRb.%20Dr.%20Claudio%20Williman%2C%20Departamento%20de%20Maldonado!5e0!3m2!1ses-419!2suy!4v1754148397401!5m2!1ses-419!2suy"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Mapa con la ubicación del salón"
        />
      </div>
    </>
  );
}

export default Contacto;
