import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import axios from 'axios';
import '../Estilos/Login.css';
import fotoLogin from '../imagenes/login/login.jpg';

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
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [contrasena, setContrasena] = useState('');
  // Mensaje debajo del formulario: { tipo: 'error' | 'exito', texto }
  const [mensaje, setMensaje] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const navigate = useNavigate();

  const iniciarSesion = async (emailLogin, passwordLogin) => {
    setMensaje(null);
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

      // Antes se quedaba en la pantalla de login con un alert; ahora lleva a donde corresponde
      navigate(decoded?.role === 'admin' ? '/admin/reservas' : '/reservar');
    } catch (error) {
      setMensaje({ tipo: 'error', texto: error.response?.data?.error || 'No se pudo iniciar sesión' });
    } finally {
      setEnviando(false);
    }
  };

  const registrarse = async () => {
    setMensaje(null);
    setEnviando(true);
    try {
      await axios.post('/usuarios/register', {
        nombre: nombre.trim(),
        email: email.trim(),
        password: contrasena.trim(),
      });
      setModoRegistro(false);
      setContrasena('');
      setMensaje({ tipo: 'exito', texto: 'Cuenta creada. Ya podés ingresar.' });
    } catch (error) {
      setMensaje({ tipo: 'error', texto: error.response?.data?.error || 'No se pudo crear la cuenta' });
    } finally {
      setEnviando(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (modoRegistro) registrarse();
    else iniciarSesion(email, contrasena);
  };

  const cambiarModo = () => {
    setModoRegistro(!modoRegistro);
    setMensaje(null);
  };

  return (
    <div className="pagina-formulario">
      <Helmet>
        <title>{modoRegistro ? 'Crear cuenta' : 'Ingresar'} | Corte&Estilo</title>
      </Helmet>

      <div className="pagina-formulario-foto" style={{ backgroundImage: `url(${fotoLogin})` }} />

      <div className="pagina-formulario-contenido">
        <div className="pagina-formulario-caja">
          <h1>{modoRegistro ? 'Crear cuenta' : 'Ingresar'}</h1>
          <p>{modoRegistro ? 'Registrate para reservar más rápido.' : 'Ingresá con tu email y contraseña.'}</p>

          <form onSubmit={handleSubmit} className="form-login">
            {modoRegistro && (
              <div className="campo">
                <label htmlFor="nombre">Nombre</label>
                <input id="nombre" type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} autoComplete="name" required />
              </div>
            )}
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
                autoComplete={modoRegistro ? 'new-password' : 'current-password'}
                required
              />
              {modoRegistro && <small className="ayuda-login">Mínimo 8 caracteres, con una mayúscula y un número.</small>}
            </div>

            {mensaje && <p className={`login-mensaje ${mensaje.tipo}`}>{mensaje.texto}</p>}

            <button type="submit" className="boton boton-oscuro login-enviar" disabled={enviando}>
              {enviando ? 'Un momento...' : modoRegistro ? 'Crear cuenta' : 'Ingresar'}
            </button>
          </form>

          <p className="login-cambiar">
            {modoRegistro ? '¿Ya tenés cuenta?' : '¿No tenés cuenta?'}{' '}
            <button type="button" onClick={cambiarModo}>
              {modoRegistro ? 'Ingresá' : 'Registrate'}
            </button>
          </p>

          {!modoRegistro && (
            <div className="login-demo">
              <span>Probar la demo como</span>
              <div className="login-demo-botones">
                {CUENTAS_DEMO.map((c) => (
                  <button
                    key={c.email}
                    type="button"
                    className="boton boton-claro"
                    disabled={enviando}
                    onClick={() => iniciarSesion(c.email, c.password)}
                  >
                    {c.rol}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;
