import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import axios from 'axios';
import '../Estilos/Navbar.css';
import { contarNuevas, EVENTO_RESERVAS_VISTAS } from '../datos/reservasVistas';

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
  // Solo el personal tiene cuenta: cualquiera con sesión ve las reservas; el equipo lo maneja el admin
  const esPersonal = Boolean(usuario?.token);
  const [nuevas, setNuevas] = useState(0);

  // Al cambiar de página: se cierra el menú del celular y se arranca desde arriba
  useEffect(() => {
    setAbierto(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  // Para el personal: cuántas reservas entraron desde que abrió la pantalla de reservas por última vez.
  // Se revisa al cambiar de página y cada minuto.
  useEffect(() => {
    if (!esPersonal) {
      setNuevas(0);
      return undefined;
    }
    let activo = true;
    const revisar = () =>
      axios
        .get('/reservas', { headers: { Authorization: `Bearer ${usuario.token}` } })
        .then((res) => activo && setNuevas(contarNuevas(res.data)))
        .catch(() => {});
    revisar();
    const intervalo = setInterval(revisar, 60000);
    const alVerlas = () => setNuevas(0);
    window.addEventListener(EVENTO_RESERVAS_VISTAS, alVerlas);
    return () => {
      activo = false;
      clearInterval(intervalo);
      window.removeEventListener(EVENTO_RESERVAS_VISTAS, alVerlas);
    };
  }, [esPersonal, usuario?.token, pathname]);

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

          {esPersonal && (
            <>
              <NavLink to="/admin/reservas" className={claseLink}>
                Reservas
                {nuevas > 0 && (
                  <span className="nav-contador" aria-label={`${nuevas} reservas nuevas`}>{nuevas}</span>
                )}
              </NavLink>
              {esAdmin && <NavLink to="/admin/usuarios" className={claseLink}>Equipo</NavLink>}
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
            ) : null /* Los clientes reservan sin cuenta: el acceso del personal está en el pie de página */}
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
