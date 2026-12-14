import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { FaRegClock } from 'react-icons/fa';
import '../Estilos/Servicios.css';
import { SERVICIOS, formatearPrecio } from '../datos/servicios';

function Servicios() {
  return (
    <section className="seccion">
      <Helmet>
        <title>Servicios y precios | Corte&Estilo</title>
        <meta name="description" content="Cortes, lavado y secado, peinados, coloración, luces y novias. Precios y duración de cada servicio." />
      </Helmet>

      <div className="contenedor">
        <span className="etiqueta">Servicios y precios</span>
        <h1 className="titulo-seccion servicios-titulo">Nuestros servicios</h1>
        <p className="texto-seccion">
          Todos los servicios incluyen asesoramiento previo. Los precios son orientativos y pueden variar según el largo del cabello.
        </p>

        <ul className="servicios-lista">
          {SERVICIOS.map((s) => (
            <li key={s.nombre} className="servicio-fila">
              <div className="servicio-info">
                <h2>{s.nombre}</h2>
                <p>{s.descripcion}</p>
              </div>
              <span className="servicio-duracion">
                <FaRegClock /> {s.duracion}
              </span>
              <strong className="servicio-precio">{formatearPrecio(s.precio)}</strong>
              <Link to="/reservar" state={{ servicio: s.nombre }} className="boton boton-claro servicio-boton">
                Reservar
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Servicios;
