import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Inicio from './pages/Inicio';
import Reservar from './pages/Reservar';
import AcercaDe from './pages/AcercaDe';
import Contacto from './pages/Contacto';
import Servicios from './pages/Servicios';
import Login from './pages/Login';
import UsuariosLista from './pages/UsuariosLista';
import ReservasAdmin from './pages/ReservasAdmin';

// Lee la sesión guardada en el navegador (si había una)
function leerUsuarioGuardado() {
  try {
    return JSON.parse(localStorage.getItem('usuario'));
  } catch {
    return null;
  }
}

function App() {
  const [usuarioLogueado, setUsuarioLogueado] = useState(leerUsuarioGuardado);

  const manejarLogin = (usuario) => {
    setUsuarioLogueado(usuario);
    localStorage.setItem('usuario', JSON.stringify(usuario));
  };

  const manejarLogout = () => {
    setUsuarioLogueado(null);
    localStorage.removeItem('usuario');
  };

  return (
    <BrowserRouter>
      <Navbar usuario={usuarioLogueado} onLogout={manejarLogout} />

      <main>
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
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
