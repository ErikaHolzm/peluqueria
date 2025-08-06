import { Helmet } from 'react-helmet';
import '../Estilos/Inicio.css';
import { Link } from 'react-router-dom';
import { FaQuoteLeft } from 'react-icons/fa';
import '../Estilos/Popular.css';
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import banner1 from '../imagenes/banner1.jpg';
import banner2 from '../imagenes/banner2.jpg';
import banner3 from '../imagenes/banner3.jpg';
import imagen3 from '../imagenes/servicios/imagen3.avif';
import imagen2 from '../imagenes/servicios/imagen2.avif';
import imagen1 from '../imagenes/servicios/imagen1.avif';
import fotopopular from "../imagenes/popular/fotopopular.avif";

import { useState, useEffect } from 'react';


function Inicio() {
  const [indiceTestimonio, setIndiceTestimonio] = useState(0);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [isMobile, setEsMobile] = useState(window.innerWidth <= 600);

  const imagenes = [banner1, banner2, banner3];
  const [indiceActual, setIndiceActual] = useState(0);
  const [fade, setFade] = useState(true); // controla si está visible


   // Estado y datos para testimonios slider
   const testimonios = [
    {
      nombre: "Ana Pérez",
      texto: "Excelente atención y resultados increíbles.",
    },
    {
      nombre: "Luis Gómez",
      texto: "Me encantó el corte, súper profesional.",
    },
    {
      nombre: "María López",
      texto: "Ambiente agradable y estilistas muy amables.",
    },
  ];
  const siguiente = () => {
    setFade(false); // inicia la opacidad en 0 (fade out)
    setTimeout(() => {
      setIndiceActual((indiceActual + 1) % imagenes.length);
      setFade(true); // vuelve la opacidad a 1 (fade in)
    }, 500); // 500ms coincide con la duración de la transición CSS
  };
  
  const anterior = () => {
    setFade(false);
    setTimeout(() => {
      setIndiceActual((indiceActual - 1 + imagenes.length) % imagenes.length);
      setFade(true);
    }, 500);
  };

  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndiceTestimonio((prev) => (prev + 1) % testimonios.length);
    }, 4000); // cambia cada 4 segundos

    return () => clearInterval(intervalo);
  }, [testimonios.length]);


  useEffect(() => {
    function handleResize() {
      setEsMobile(window.innerWidth <= 600);
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  

  return (
    <div className='inicio-container'>
      <Helmet>
        <title>Inicio | Peluquería Erika</title>
        <meta name="description" content="Bienvenid@ a la peluquería de Erika" />
      </Helmet>

         {/* Banner con slider */}
      <section className="banner">
        <div className="slider">
        <button onClick={anterior}><FaChevronLeft /></button>


          <img
            src={imagenes[indiceActual]}
            alt={`Banner ${indiceActual + 1}`}
            className="imagen-slider"
            style={{ opacity: fade ? 1 : 0, transition: 'opacity 0.5s ease-in-out' }}
          />

          <div className="imagen-slider" style={{ display: 'none' }}></div>
          
          <div className="texto-sobre-imagen">   
               <h1>¿Estás lista <br />para tu <br />mejor versión?</h1>
               <Link to="/reservar" className="btn-reservar1">
                  Reservar
                </Link>   
                
                
          </div>
          
        
          <button onClick={siguiente}><FaChevronRight /></button>
        </div>
      </section>
        {/* Mostrar botón hamburguesa SOLO en móvil */}
        {isMobile && (
          <>
            <button className="menu-hamburguesa" onClick={() => setMenuAbierto(!menuAbierto)}>
                ☰
              </button>

            {menuAbierto && (
                <div className="menu-mobile">
                <p>Haz el cambio de look!</p>
                <Link to="/reservar" className="btn-reservar-mobile">
                  Reservar
                </Link>           
                  
               </div>
             )}
            </>
          )}

       {/* Servicios */}
      <section className="servicios">
         
        <div className="servicios-lista">

          <div className="servicio-item">
            <img src={imagen3} alt="Servicio 1" />
            <h3>Corte de Cabello</h3>
            <p>Diseños modernos y personalizados para vos.</p>
          </div>

          <div className="servicio-item">
              <img src={imagen2} alt="Servicio 1" />
              <h3>Peinados</h3>
              <p>Para cualquier ocasión especial.</p>
          </div>

          <div className="servicio-item">
              <img src={imagen1} alt="Servicio 1" />
              <h3>Coloración</h3>
              <p>Colores vibrantes y naturales.</p>
          </div>
           
                  
              
        </div>
        <Link to="/servicios" className="btn-ver-servicios">
                Ver Servicios
              </Link>
       
      </section>
      <section className="testimonios">
         
        <div className="testimonios-contenedor">
          <div className="testimonio-item">
            <p>El mejor en el mundo</p>
             
          </div>
          <div className="testimonio-item fondo-negro">
          <FaQuoteLeft className="icono-comilla"  />
            
             
          </div>
          <div className="testimonio-item slider-testimonios">
            <p>"{testimonios[indiceTestimonio].texto}"</p>
            <h4>- {testimonios[indiceTestimonio].nombre}</h4>
          </div>
        </div>
      </section>
      <section className="contenedor-popular">
        <div className='cont-titulo'>
        <h2 className="titulo-mejor-servicio">Nuestro servicio más popular</h2>

        </div>
        
        <div className="servicio-popular-contenedor">
          <img src={fotopopular} alt="Lavado y secado" className="imagen-servicio-popular" />
          
          <div className="info-servicio-popular">
            <h3>Lavado y secado</h3>
            <p> 1h</p>
            <p> $600</p>
            <div className='contenedor-botn'>
            <Link to="/reservar" className="btn-ver-servicios1">
                Reservar
              </Link>
            </div>
            
          </div>
        </div>
      </section>


    </div>
  );
}

export default Inicio;
