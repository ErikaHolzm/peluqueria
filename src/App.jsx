import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Inicio from './pages/Inicio';
import Reservar from './pages/Reservar';
import AcercaDe from './pages/AcercaDe';
import Contacto from './pages/Contacto';
import Servicios from './pages/Servicios';
import Footer from './components/Footer';
import './Estilos/Inicio.css'

function App() {
  return (
    <BrowserRouter>
      <nav className="menu-nav">
        <Link to="/"  >Inicio</Link>
        <Link to="/reservar">Reservar</Link>
        <Link to="/acercade">Acerca de</Link>
        <Link to="/servicios">Servicios</Link>
        <Link to="/contacto">Contacto</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/reservar" element={<Reservar />} />
        <Route path="/acercade" element={<AcercaDe />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>



      <Footer />
    </BrowserRouter>
  );
}

export default App;

