import { useCallback, useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight, FaStar, FaRegClock, FaMapMarkerAlt } from 'react-icons/fa';
import '../Estilos/Inicio.css';
import banner1 from '../imagenes/banner1.jpg';
import banner2 from '../imagenes/banner2.jpg';
import banner3 from '../imagenes/banner3.jpg';
import imagenCorte from '../imagenes/servicios/imagen3.avif';
import imagenPeinado from '../imagenes/servicios/imagen2.avif';
import imagenColor from '../imagenes/servicios/imagen1.avif';
import fotoPopular from '../imagenes/popular/fotopopular.avif';
import { SERVICIOS, formatearPrecio } from '../datos/servicios';

const SLIDES = [
  { imagen: banner2, titulo: 'Tu mejor versión empieza acá', texto: 'Cortes, color y peinados con un equipo que te escucha.' },
  { imagen: banner1, titulo: 'Pelo sano y con brillo', texto: 'Cortes, brushing y tratamientos con productos profesionales.' },
  { imagen: banner3, titulo: 'Listas para tu gran día', texto: 'Peinados para eventos y novias, con prueba previa.' },
];

const DESTACADOS = [
  { nombre: 'Corte', imagen: imagenCorte },
  { nombre: 'Peinado', imagen: imagenPeinado },
  { nombre: 'Coloración', imagen: imagenColor },
];

const TESTIMONIOS = [
  { nombre: 'Ana P.', texto: 'Excelente atención y resultados increíbles. Salí con el corte que quería.' },
  { nombre: 'Luis G.', texto: 'Me encantó el corte, súper profesionales y puntuales con el turno.' },
  { nombre: 'María L.', texto: 'Ambiente agradable y estilistas muy amables. Reservar en línea es comodísimo.' },
];

const CADA_MS = 6000;

function Inicio() {
  const [actual, setActual] = useState(0);
  const [pausado, setPausado] = useState(false);

  const irA = useCallback((indice) => setActual((indice + SLIDES.length) % SLIDES.length), []);

  // Pasa sola cada 6 segundos, salvo que el mouse esté encima.
  // Depende de "actual" para que, si tocás una flecha, el tiempo vuelva a empezar.
  useEffect(() => {
    if (pausado) return undefined;
    const id = setInterval(() => setActual((i) => (i + 1) % SLIDES.length), CADA_MS);
    return () => clearInterval(id);
  }, [pausado, actual]);

  const servicio = (nombre) => SERVICIOS.find((s) => s.nombre === nombre);
  const popular = servicio('Lavado y secado');

  return (
    <div className="inicio">
      <Helmet>
        <title>Corte&Estilo | Peluquería en Maldonado</title>
        <meta name="description" content="Peluquería en Maldonado: cortes, color, peinados y novias. Reservá tu turno en línea." />
      </Helmet>

      {/* Slider principal: las fotos están apiladas y se cruzan con un fundido */}
      <section
        className="hero"
        onMouseEnter={() => setPausado(true)}
        onMouseLeave={() => setPausado(false)}
        aria-roledescription="carrusel"
      >
        {SLIDES.map((slide, i) => (
          <div
            key={slide.titulo}
            className={`hero-slide${i === actual ? ' visible' : ''}`}
            style={{ backgroundImage: `url(${slide.imagen})` }}
            aria-hidden={i !== actual}
          />
        ))}
        <div className="hero-sombra" />

        <div className="hero-contenido">
          <span className="etiqueta hero-etiqueta">Peluquería en Maldonado</span>
          <h1 key={actual} className="hero-titulo">{SLIDES[actual].titulo}</h1>
          <p className="hero-texto">{SLIDES[actual].texto}</p>
          <div className="hero-botones">
            <Link to="/reservar" className="boton boton-primario">Reservar turno</Link>
            <Link to="/servicios" className="boton boton-blanco">Ver servicios</Link>
          </div>
        </div>

        <div className="hero-controles">
          <button type="button" className="hero-flecha" onClick={() => irA(actual - 1)} aria-label="Foto anterior">
            <FaChevronLeft />
          </button>
          <div className="hero-puntos">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.titulo}
                type="button"
                className={`hero-punto${i === actual ? ' activo' : ''}`}
                onClick={() => irA(i)}
                aria-label={`Ir a la foto ${i + 1}`}
              />
            ))}
          </div>
          <button type="button" className="hero-flecha" onClick={() => irA(actual + 1)} aria-label="Foto siguiente">
            <FaChevronRight />
          </button>
        </div>
      </section>

      {/* Datos rápidos */}
      <section className="datos-rapidos">
        <div className="dato">
          <FaRegClock />
          <div>
            <strong>Lunes a sábado</strong>
            <span>9:00 a 18:00</span>
          </div>
        </div>
        <div className="dato">
          <FaMapMarkerAlt />
          <div>
            <strong>Avenida Principal 123</strong>
            <span>Maldonado, Uruguay</span>
          </div>
        </div>
        <div className="dato">
          <FaStar />
          <div>
            <strong>Reserva en línea</strong>
            <span>Elegí día y hora en un minuto</span>
          </div>
        </div>
      </section>

      {/* Servicios destacados */}
      <section className="seccion">
        <div className="contenedor">
          <div className="encabezado-fila">
            <div>
              <span className="etiqueta">Servicios</span>
              <h2 className="titulo-seccion">Lo que hacemos</h2>
            </div>
            <Link to="/servicios" className="boton boton-claro">Ver todos los servicios</Link>
          </div>

          <div className="destacados">
            {DESTACADOS.map((d) => {
              const s = servicio(d.nombre);
              return (
                <article key={d.nombre} className="destacado">
                  <div className="destacado-foto">
                    <img src={d.imagen} alt={d.nombre} loading="lazy" />
                  </div>
                  <div className="destacado-cuerpo">
                    <h3>{s.nombre}</h3>
                    <p>{s.descripcion}</p>
                    <div className="destacado-pie">
                      <span>{s.duracion}</span>
                      <strong>{formatearPrecio(s.precio)}</strong>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Servicio más pedido */}
      <section className="seccion popular">
        <div className="contenedor popular-grilla">
          <div className="popular-foto">
            <img src={fotoPopular} alt="Lavado y secado" loading="lazy" />
          </div>
          <div className="popular-texto">
            <span className="etiqueta">El más pedido</span>
            <h2 className="titulo-seccion">{popular.nombre}</h2>
            <p>
              {popular.descripcion} Ideal para una salida o para empezar la semana con el pelo impecable.
            </p>
            <ul className="popular-datos">
              <li><span>Duración</span><strong>{popular.duracion}</strong></li>
              <li><span>Precio</span><strong>{formatearPrecio(popular.precio)}</strong></li>
            </ul>
            <Link to="/reservar" state={{ servicio: popular.nombre }} className="boton boton-oscuro">
              Reservar {popular.nombre.toLowerCase()}
            </Link>
          </div>
        </div>
      </section>

      {/* Opiniones */}
      <section className="seccion">
        <div className="contenedor">
          <span className="etiqueta">Opiniones</span>
          <h2 className="titulo-seccion">Lo que dicen nuestras clientas</h2>
          <div className="testimonios">
            {TESTIMONIOS.map((t) => (
              <figure key={t.nombre} className="testimonio">
                <div className="testimonio-estrellas" aria-label="5 estrellas">
                  {[1, 2, 3, 4, 5].map((n) => <FaStar key={n} />)}
                </div>
                <blockquote>“{t.texto}”</blockquote>
                <figcaption>{t.nombre}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Llamado final */}
      <section className="cierre">
        <h2>¿Lista para tu próximo cambio?</h2>
        <p>Reservá en línea y elegí el horario que te quede cómodo.</p>
        <Link to="/reservar" className="boton boton-primario">Reservar turno</Link>
      </section>
    </div>
  );
}

export default Inicio;
