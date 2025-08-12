import { useState } from 'react';
import '../Estilos/Login.css';
import login from '../imagenes/login/login.jpg';
import axios from 'axios';

function parseJwt(token) {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch {
    return null;
  }
}

function Login({ onLogin }) {
  const [modoRegistro, setModoRegistro] = useState(false);

  // Login
  const [email, setEmail] = useState('');
  const [contrasena, setContrasena] = useState('');

  // Registro
  const [nuevoNombre, setNuevoNombre] = useState('');
  const [nuevoEmail, setNuevoEmail] = useState('');
  const [nuevaContrasena, setNuevaContrasena] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:3001/usuarios/login', {
        email: email.trim(),
        password: contrasena.trim(),
      });

      const { token } = response.data;

      // Decodificar token para obtener role y otros datos
      const decoded = parseJwt(token);
      console.log("Token decodificado:", decoded);

      // Guardar en localStorage: token y usuario decodificado (con role)
      localStorage.setItem('usuario', JSON.stringify({ token, ...decoded }));

      // Actualizar estado global con token y datos decodificados
      onLogin({ token, ...decoded });

      alert('Iniciaste sesión correctamente');
    } catch (error) {
      console.error('Error login:', error.response?.data || error.message);
      alert('Usuario o contraseña incorrectos');
    }
  };

  const handleRegistro = async (e) => {
    e.preventDefault();

    try {
      await axios.post('http://localhost:3001/usuarios/register', {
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
