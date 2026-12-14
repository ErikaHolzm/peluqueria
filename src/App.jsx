import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { FaUser } from "react-icons/fa";
import Inicio from './pages/Inicio';
import React, { useState, useEffect  } from 'react';
import Reservar from './pages/Reservar';
import AcercaDe from './pages/AcercaDe';
import Contacto from './pages/Contacto';
import Servicios from './pages/Servicios';
import Footer from './components/Footer';
import Login from './pages/Login';
import './Estilos/Navbar.css';
import UsuariosLista from './pages/UsuariosLista';
import ReservasAdmin from './pages/ReservasAdmin';

function App() {

  const [usuarioLogueado, setUsuarioLogueado] = useState(null);


  useEffect(() => {
    const usuarioGuardado = localStorage.getItem('usuario');
    if (usuarioGuardado) {
      setUsuarioLogueado(JSON.parse(usuarioGuardado));
    }
  }, []);
  

  const manejarLogin = (usuario) => {
    setUsuarioLogueado(usuario); 
    localStorage.setItem('usuario', JSON.stringify(usuario)); 
  };
  

  const manejarLogout = () => {
    setUsuarioLogueado(null);  //sacamos el nombre del estado
    localStorage.removeItem('usuario'); //lo borro del navegador
  };

  return (
    <BrowserRouter>
      <nav className="menu-nav">
        <Link to="/"  >Inicio</Link>
        <Link to="/reservar">Reservar</Link>
        <Link to="/acercade">Acerca de</Link>
        <Link to="/servicios">Servicios</Link>
        <Link to="/contacto">Contacto</Link>
         

          {/* Si el usuario es admin, mostrar enlace a panel */}
          {usuarioLogueado?.role === 'admin' && (
            <>
              <Link to="/admin/reservas">Reservas</Link>
              <Link to="/admin/usuarios">Usuarios</Link>
            </>
          )}

         {/*Si no hay usuario logueado se muestra el boton iniciar sesion*/}
        {!usuarioLogueado && (
          <Link to="/login" className="login-link">
            <FaUser className="login-icon" /> Iniciar sesión
          </Link>
        )}
        {/*Si hay usuario logueado se muestra el boton cerrar sesion*/}
        {usuarioLogueado && (
          <div className="usuario-saludo">
            <span className="saludo">Hola, {usuarioLogueado.nombre?.split(' ')[0] || usuarioLogueado.email}!</span>
            <button onClick={manejarLogout} className="btn-logout">Cerrar sesión</button>
          </div>
        )}

      </nav>

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/reservar" element={<Reservar />} />
        <Route path="/acercade" element={<AcercaDe />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/login" element={<Login onLogin={manejarLogin} />} />

        <Route path="/admin/usuarios" element={<UsuariosLista />} />
        <Route path="/admin/reservas" element={<ReservasAdmin />} />

      </Routes>



      <Footer />
    </BrowserRouter>
  );
}

export default App;

