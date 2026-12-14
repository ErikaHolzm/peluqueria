import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import '../Estilos/Navbar.css';

const LINKS = [
  { to: '/', texto: 'Inicio' },
  { to: '/servicios', texto: 'Servicios' },
  { to: '/acercade', texto: 'Nosotros' },
  { to: '/contacto', texto: 'Contacto' },
];

function Navbar({ usuario, onLogout }) {
  const [abierto, setAbierto] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const esAdmin = usuario?.role === 'admin';

  // Al cambiar de página: se cierra el menú del celular y se arranca desde arriba
  useEffect(() => {
    setAbierto(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  const cerrarSesion = () => {
    onLogout();
    navigate('/');
  };

  const claseLink = ({ isActive }) => `nav-link${isActive ? ' activo' : ''}`;

  return (
    <header className="nav">
      <div className="nav-interior">
        <Link to="/" className="nav-logo">
          Corte<span>&amp;</span>Estilo
        </Link>

        <button
          type="button"
          className="nav-hamburguesa"
          onClick={() => setAbierto(!abierto)}
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={abierto}
        >
          {abierto ? <FaTimes /> : <FaBars />}
        </button>

        <nav className={`nav-menu${abierto ? ' abierto' : ''}`}>
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end className={claseLink}>
              {l.texto}
            </NavLink>
          ))}

          {esAdmin && (
            <>
              <NavLink to="/admin/reservas" className={claseLink}>Reservas</NavLink>
              <NavLink to="/admin/usuarios" className={claseLink}>Usuarios</NavLink>
            </>
          )}

          <div className="nav-acciones">
            {usuario ? (
              <>
                <span className="nav-saludo">Hola, {usuario.nombre?.split(' ')[0] || usuario.email}</span>
                <button type="button" className="nav-salir" onClick={cerrarSesion}>
                  Salir
                </button>
              </>
            ) : (
              <NavLink to="/login" className={claseLink}>Ingresar</NavLink>
            )}
            <Link to="/reservar" className="boton boton-oscuro nav-reservar">
              Reservar turno
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
