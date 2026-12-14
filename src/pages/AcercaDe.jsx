import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import '../Estilos/AcercaDe.css';
import fotoEquipo from '../imagenes/acercade/acercade.avif';

const VALORES = [
  { titulo: 'Escuchamos primero', texto: 'Antes de cortar o teñir, hablamos de lo que querés y de lo que le queda bien a tu pelo.' },
  { titulo: 'Productos profesionales', texto: 'Trabajamos con marcas profesionales que cuidan el cabello y el color.' },
  { titulo: 'Tu tiempo importa', texto: 'Reservás en línea y te atendemos a la hora acordada.' },
];

function AcercaDe() {
  return (
    <section className="seccion">
      <Helmet>
        <title>Nosotros | Corte&Estilo</title>
        <meta name="description" content="Conocé a Corte&Estilo, peluquería en Maldonado: nuestra forma de trabajar y nuestro equipo." />
      </Helmet>

      <div className="contenedor nosotros">
        <div className="nosotros-texto">
          <span className="etiqueta">Nosotros</span>
          <h1 className="titulo-seccion">Una peluquería de barrio con mirada actual</h1>
          <p>
            Corte&Estilo nació en Maldonado con una idea simple: que ir a la peluquería sea un momento para vos.
            Somos un equipo chico de estilistas que se capacita todos los años en técnicas de corte y color.
          </p>
          <p>
            Atendemos con turno para que no tengas que esperar, y nos tomamos el tiempo de entender qué buscás
            antes de empezar: un cambio grande, un retoque o el peinado para un día especial.
          </p>
          <Link to="/reservar" className="boton boton-oscuro">Reservar turno</Link>
        </div>

        <div className="nosotros-foto">
          <img src={fotoEquipo} alt="Estilista trabajando en el salón" />
        </div>
      </div>

      <div className="contenedor valores">
        {VALORES.map((v, i) => (
          <article key={v.titulo} className="valor">
            <span className="valor-numero">0{i + 1}</span>
            <h2>{v.titulo}</h2>
            <p>{v.texto}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default AcercaDe;
