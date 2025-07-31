import { Helmet } from 'react-helmet';
import '../Estilos/Servicios.css';
import { Link } from 'react-router-dom';


function Servicios() {
  const listaServicios = [
    { nombre: 'Lavado y secado', duracion: '1 h', precio: 600 },
    { nombre: 'Corte', duracion: '1 h', precio: 150 },
    { nombre: 'Corte y secado', duracion: '1 h', precio: 200 },
    { nombre: 'Coloración simple', duracion: '1 h', precio: 700 },
    { nombre: 'Luces', duracion: '1 h', precio: 600 },
    { nombre: 'Cabello de novia', duracion: '1 h', precio: 800 },
  ];

  return (
    <section className="servicios-columna">
      <Helmet>
        <title>Servicios | Peluquería Erika</title>
        <meta name="description" content="Servicios profesionales de peluquería como corte, secado, coloración y más en Peluquería Erika." />
        <meta name="keywords" content="peluquería, servicios, corte, coloración, reservar, Erika, secado" />
      </Helmet>

      <h1 className="titulo-servicios">Nuestros Servicios</h1>

      {listaServicios.map((servicio, index) => (
      <div className="servicio-item" key={index}>
        <h2 className="titulo-servicio">{servicio.nombre}</h2>
        <p className="detalle-servicio" >{servicio.duracion}</p>
        <p className="detalle-servicio">${servicio.precio}</p>
        <div className="boton-contenedor">
        <Link to="/reservar" className="btn-reservar"  >
                  Reservar
                </Link> 
         
        </div>
      </div>
    ))}

    </section>
  );
}

export default Servicios;


