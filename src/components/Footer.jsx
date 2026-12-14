import { Link } from 'react-router-dom';
import { FaInstagram, FaFacebookF } from 'react-icons/fa';
import '../Estilos/Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grilla">
        <div>
          <Link to="/" className="footer-logo">
            Corte<span>&amp;</span>Estilo
          </Link>
          <p className="footer-texto">Peluquería en Maldonado. Cortes, color, peinados y novias.</p>
          <div className="footer-redes">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FaFacebookF />
            </a>
          </div>
        </div>

        <div>
          <h2 className="footer-titulo">Visitanos</h2>
          <p>Avenida Principal 123</p>
          <p>Maldonado, Uruguay</p>
          <p>Lunes a sábado, 9:00 a 18:00</p>
        </div>

        <div>
          <h2 className="footer-titulo">Contacto</h2>
          <p><a href="tel:+59899123456">099 123 456</a></p>
          <p><a href="mailto:contacto@corteyestilo.com">contacto@corteyestilo.com</a></p>
        </div>

        <div>
          <h2 className="footer-titulo">Navegación</h2>
          <p><Link to="/servicios">Servicios</Link></p>
          <p><Link to="/acercade">Nosotros</Link></p>
          <p><Link to="/reservar">Reservar turno</Link></p>
          <p><Link to="/login">Acceso del personal</Link></p>
        </div>
      </div>

      <p className="footer-copy">© {new Date().getFullYear()} Corte&amp;Estilo · Sitio de demostración</p>
    </footer>
  );
}

export default Footer;
