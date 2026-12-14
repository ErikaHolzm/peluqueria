import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import axios from 'axios';
import '../Estilos/Login.css';
import fotoLogin from '../imagenes/login/login.jpg';

// Cuenta de prueba de la demo pública
const CUENTA_DEMO = { email: 'admin.demo@example.com', password: 'AdminDemo-2026' };

function parseJwt(token) {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch {
    return null;
  }
}

// Acceso solo para el personal del salón. Los clientes reservan sin cuenta, así que ya no hay registro público:
// las cuentas del equipo las crea un administrador desde "Usuarios".
function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);
  const navigate = useNavigate();

  const iniciarSesion = async (emailLogin, passwordLogin) => {
    setError('');
    setEnviando(true);
    try {
      const response = await axios.post('/usuarios/login', {
        email: emailLogin.trim(),
        password: passwordLogin.trim(),
      });

      const { token } = response.data;
      // El token trae el id, el nombre y el rol de la persona
      const decoded = parseJwt(token);
      onLogin({ token, ...decoded });
      navigate('/admin/reservas');
    } catch (err) {
      setError(err.response?.data?.error || 'No se pudo iniciar sesión');
    } finally {
      setEnviando(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    iniciarSesion(email, contrasena);
  };

  return (
    <div className="pagina-formulario">
      <Helmet>
        <title>Acceso del personal | Corte&Estilo</title>
      </Helmet>

      <div className="pagina-formulario-foto" style={{ backgroundImage: `url(${fotoLogin})` }} />

      <div className="pagina-formulario-contenido">
        <div className="pagina-formulario-caja">
          <span className="etiqueta">Personal del salón</span>
          <h1>Acceso del personal</h1>
          <p>
            Para ver y gestionar las reservas. Si querés reservar un turno no necesitás cuenta:{' '}
            <Link to="/reservar" className="login-link">reservá acá</Link>.
          </p>

          <form onSubmit={handleSubmit} className="form-login">
            <div className="campo">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
            </div>
            <div className="campo">
              <label htmlFor="contrasena">Contraseña</label>
              <input
                id="contrasena"
                type="password"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            {error && <p className="login-mensaje error">{error}</p>}

            <button type="submit" className="boton boton-oscuro login-enviar" disabled={enviando}>
              {enviando ? 'Un momento...' : 'Ingresar'}
            </button>
          </form>

          <div className="login-demo">
            <span>¿Venís a ver la demo?</span>
            <button
              type="button"
              className="boton boton-claro login-demo-boton"
              disabled={enviando}
              onClick={() => iniciarSesion(CUENTA_DEMO.email, CUENTA_DEMO.password)}
            >
              Entrar como administrador de prueba
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
