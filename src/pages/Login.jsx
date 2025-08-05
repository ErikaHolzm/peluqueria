import { useState } from 'react';
import '../Estilos/Login.css';
import login from '../imagenes/login/login.jpg';

function Login({onLogin}) {
    const [usuario, setUsuario] = useState('');
    const [contrasena, setContrasena] = useState('');
     

  
    const handleSubmit = (e) => {
        e.preventDefault();
        if (usuario === 'admin' && contrasena === '1234') {
          onLogin(usuario);
          alert("Iniciaste sesión")
        } else {
          alert('Usuario o contraseña incorrectos');
        }
      };

    

    return (
      <div className="login-page" style={{
        backgroundImage: `url(${login})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh',
        paddingTop: '2rem',
        paddingBottom: '2rem',
      }}>  
        <div className="login-container">
          <h2>Login</h2>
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
        </div>
      </div>
    );
  }
  

export default Login;

  