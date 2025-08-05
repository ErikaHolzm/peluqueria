import { FaInstagram, FaFacebookF } from 'react-icons/fa';
import React from 'react';
import './../Estilos/Footer.css';

function Footer() {
  return (
    <footer className="footer" role="contentinfo">
  <div className="footer-contenido">
    
    <div className="footer-left">
      <h2 className="footer-titulo">Corte&Estilo</h2>
      <p className="footer-copy">© 2025 Peluquería Erika. Todos los derechos reservados.</p>
    </div>

    <div className="footer-right">
    <div className="footer-textos">
        <p>Dirección: Avenida Principal 123, Maldonado, Uruguay</p>
        <p >Teléfono: <a className='contacto-link' href="tel:+59899123456">099 123 456</a></p>
        <p>Email: <a className='contacto-link' href="mailto:contacto@pelu.com">contacto@pelu.com</a></p>

        <div className='footer-legales'>
            <p>Términos y condiciones </p>
            <p>Política de privacidad</p>
        </div>
        
    </div>

    <div className="redes-sociales">
        <a href="https://instagram.com/tuusuario" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
      <FaInstagram />
        </a>
        <a href="https://facebook.com/tuusuario" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
        <FaFacebookF />
        </a>
    </div>
    </div>

  </div>
</footer>



  );
}

export default Footer;
