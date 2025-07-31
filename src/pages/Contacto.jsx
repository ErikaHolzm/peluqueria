import './../Estilos/Contacto.css' 

import { Helmet } from 'react-helmet';

function Contacto() {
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
    </section>
  );
}

export default Contacto;
