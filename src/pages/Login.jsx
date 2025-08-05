import { useState } from 'react';
import '../Estilos/Login.css';
import login from '../imagenes/login/login.jpg';

function Login({ onLogin }) {
  const [modoRegistro, setModoRegistro] = useState(false);

  // Estados login
  const [usuario, setUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');

  // Estados registro
  const [nuevoUsuario, setNuevoUsuario] = useState('');
  const [nuevoCelular, setNuevoCelular] = useState('');
  const [nuevaContrasena, setNuevaContrasena] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (usuario === 'admin' && contrasena === '1234') {
      onLogin(usuario);
      alert('Iniciaste sesión');
    } else {
      alert('Usuario o contraseña incorrectos');
    }
  };

  const handleRegistro = (e) => {
    e.preventDefault();
    // Aquí podrías hacer validaciones y guardar el usuario nuevo
    alert(`Registrado: ${nuevoUsuario}, celular: ${nuevoCelular}`);
    setModoRegistro(false);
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
        <h2 className="titulo-auth">
          {modoRegistro ? 'Registro' : 'Login'}
        </h2>



        {modoRegistro ? (
          <form onSubmit={handleRegistro}>
            <h3>Nombre de usuario</h3>
            <input
              type="text"
              placeholder="Usuario"
              required
              value={nuevoUsuario}
              onChange={(e) => setNuevoUsuario(e.target.value)}
            />

            <h3>Celular</h3>
            <input
              type="tel"
              placeholder="Celular"
              required
              value={nuevoCelular}
              onChange={(e) => setNuevoCelular(e.target.value)}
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
            <h3>Nombre</h3>
            <input
              type="text"
              placeholder="Usuario"
              required
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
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


  