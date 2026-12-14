import { useState } from 'react';
import '../Estilos/Login.css';
import login from '../imagenes/login/login.jpg';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

// Cuentas de prueba de la demo pública
const CUENTAS_DEMO = [
  { rol: 'Administrador', email: 'admin.demo@example.com', password: 'AdminDemo-2026' },
  { rol: 'Cliente', email: 'cliente.demo@example.com', password: 'ClienteDemo-2026' },
];

function parseJwt(token) {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch {
    return null;
  }
}

function Login({ onLogin }) {
  const [modoRegistro, setModoRegistro] = useState(false);
  const navigate = useNavigate();

  // Login
  const [email, setEmail] = useState('');
  const [contrasena, setContrasena] = useState('');

  // Registro
  const [nuevoNombre, setNuevoNombre] = useState('');
  const [nuevoEmail, setNuevoEmail] = useState('');
  const [nuevaContrasena, setNuevaContrasena] = useState('');

  const iniciarSesion = async (emailLogin, passwordLogin) => {
    try {
      const response = await axios.post('/usuarios/login', {
        email: emailLogin.trim(),
        password: passwordLogin.trim(),
      });

      const { token } = response.data;
      // Decodificar token para obtener role y otros datos
      const decoded = parseJwt(token);

      localStorage.setItem('usuario', JSON.stringify({ token, ...decoded }));
      onLogin({ token, ...decoded });

      // Antes se quedaba en la pantalla de login con un alert; ahora lleva a donde corresponde
      navigate(decoded?.role === 'admin' ? '/admin/reservas' : '/reservar');
    } catch (error) {
      alert(error.response?.data?.error || 'No se pudo iniciar sesión');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    iniciarSesion(email, contrasena);
  };

  const handleRegistro = async (e) => {
    e.preventDefault();

    try {
      await axios.post('/usuarios/register', {
        nombre: nuevoNombre.trim(),
        email: nuevoEmail.trim(),
        password: nuevaContrasena.trim(),
      });

      alert('Registrado correctamente, ahora podés iniciar sesión');

      setModoRegistro(false);
      setNuevoNombre('');
      setNuevoEmail('');
      setNuevaContrasena('');
    } catch (error) {
      console.error('Error en registro:', error.response?.data || error.message);
      alert('Error en el registro: ' + (error.response?.data?.error || error.message));
    }
  };

  return (
    <div
      className="login-page"
      style={{
        backgroundImage: `url(${login})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh',
        paddingTop: '2rem',
        paddingBottom: '2rem',
      }}
    >
      <div className="login-container">
        <h2 className="titulo-auth">{modoRegistro ? 'Registro' : 'Login'}</h2>

        {modoRegistro ? (
          <form onSubmit={handleRegistro}>
            <h3>Nombre</h3>
            <input
              type="text"
              placeholder="Nombre"
              required
              value={nuevoNombre}
              onChange={(e) => setNuevoNombre(e.target.value)}
            />
            <h3>Email</h3>
            <input
              type="email"
              placeholder="Email"
              required
              value={nuevoEmail}
              onChange={(e) => setNuevoEmail(e.target.value)}
            />
            <h3>Crear contraseña</h3>
            <input
              type="password"
              placeholder="Contraseña"
              required
              value={nuevaContrasena}
              onChange={(e) => setNuevaContrasena(e.target.value)}
            />
            <button type="submit">Registrarse</button>
          </form>
        ) : (
          <form onSubmit={handleSubmit}>
            <h3>Email</h3>
            <input
              type="email"
              placeholder="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <h3>Contraseña</h3>
            <input
              type="password"
              placeholder="Contraseña"
              required
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
            />
            <button type="submit">Ingresar</button>
          </form>
        )}

        {!modoRegistro && (
          <div className="login-demo">
            <p>Probar la demo como:</p>
            {CUENTAS_DEMO.map((c) => (
              <button key={c.email} type="button" onClick={() => iniciarSesion(c.email, c.password)}>
                {c.rol}
              </button>
            ))}
          </div>
        )}

        <p style={{ marginTop: '1rem' }}>
          {modoRegistro ? '¿Ya tenés cuenta? ' : '¿No tenés cuenta? '}
          <button
            type="button"
            className="boton-switch-login"
            onClick={() => setModoRegistro(!modoRegistro)}
          >
            {modoRegistro ? 'Iniciá sesión' : 'Registrate'}
          </button>
        </p>
      </div>
    </div>
  );
}

export default Login;
