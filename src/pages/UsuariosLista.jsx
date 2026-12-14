import { useEffect, useState } from 'react';
import axios from 'axios';
import EditarUsuario from './EditarUsuario';
import '../Estilos/UsuariosLista.css';

export const NOMBRE_ROL = { admin: 'Administrador', user: 'Personal' };
const VACIO = { nombre: '', email: '', password: '', role: 'user' };

function UsuariosLista() {
  const [usuarios, setUsuarios] = useState([]);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  // Formulario para sumar a alguien del equipo (ya no hay registro público)
  const [nuevo, setNuevo] = useState(VACIO);
  const [mensaje, setMensaje] = useState(null); // { tipo, texto }
  const [creando, setCreando] = useState(false);

  const usuarioGuardado = localStorage.getItem('usuario');
  const token = usuarioGuardado ? JSON.parse(usuarioGuardado).token : null;

  useEffect(() => {
    if (!token) {
      setError('Iniciá sesión como administrador para ver el equipo.');
      setCargando(false);
      return;
    }
    axios
      .get('/usuarios/', { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => setUsuarios(res.data))
      .catch((err) => setError(err.response?.data?.error || 'Error al obtener usuarios'))
      .finally(() => setCargando(false));
  }, [token]);

  const cambiar = (e) => setNuevo({ ...nuevo, [e.target.name]: e.target.value });

  const crear = async (e) => {
    e.preventDefault();
    setCreando(true);
    setMensaje(null);
    try {
      const res = await axios.post('/usuarios/register', nuevo, { headers: { Authorization: `Bearer ${token}` } });
      setUsuarios([...usuarios, res.data]);
      setNuevo(VACIO);
      setMensaje({ tipo: 'exito', texto: `${res.data.nombre} ya puede ingresar con su email.` });
    } catch (err) {
      setMensaje({ tipo: 'error', texto: err.response?.data?.error || 'No se pudo crear la cuenta' });
    } finally {
      setCreando(false);
    }
  };

  const manejarActualizarUsuario = (usuarioActualizado) => {
    setUsuarios(usuarios.map((u) => (u.id === usuarioActualizado.id ? usuarioActualizado : u)));
    setUsuarioSeleccionado(null);
  };

  if (cargando) return <p className="usuarios-estado">Cargando el equipo...</p>;
  if (error) return <p className="usuarios-estado usuarios-error">{error}</p>;

  return (
    <div className="usuarios-lista-container">
      {!usuarioSeleccionado ? (
        <>
          <h2>Equipo</h2>
          <p className="usuarios-ayuda">Las personas que pueden ingresar al panel. Los clientes reservan sin cuenta.</p>

          <ul>
            {usuarios.map((u) => (
              <li key={u.id}>
                <div className="info">
                  <strong>{u.nombre}</strong>
                  <span>{u.email}</span>
                </div>
                <span className={`usuarios-rol rol-${u.role}`}>{NOMBRE_ROL[u.role] || u.role}</span>
                <button className="btn-editar" onClick={() => setUsuarioSeleccionado(u)}>Editar</button>
              </li>
            ))}
          </ul>

          <form className="usuarios-nuevo" onSubmit={crear}>
            <h3>Sumar a alguien del equipo</h3>
            <div className="usuarios-nuevo-campos">
              <div className="campo">
                <label htmlFor="n-nombre">Nombre</label>
                <input id="n-nombre" name="nombre" value={nuevo.nombre} onChange={cambiar} required />
              </div>
              <div className="campo">
                <label htmlFor="n-email">Email</label>
                <input id="n-email" name="email" type="email" value={nuevo.email} onChange={cambiar} required />
              </div>
              <div className="campo">
                <label htmlFor="n-password">Contraseña inicial</label>
                <input id="n-password" name="password" type="password" value={nuevo.password} onChange={cambiar} autoComplete="new-password" required />
                <small>Mínimo 8 caracteres, con una mayúscula y un número.</small>
              </div>
              <div className="campo">
                <label htmlFor="n-role">Rol</label>
                <select id="n-role" name="role" value={nuevo.role} onChange={cambiar}>
                  <option value="user">Personal</option>
                  <option value="admin">Administrador</option>
                </select>
              </div>
            </div>
            {mensaje && <p className={`usuarios-mensaje ${mensaje.tipo}`}>{mensaje.texto}</p>}
            <button type="submit" className="boton boton-oscuro" disabled={creando}>
              {creando ? 'Creando...' : 'Crear cuenta'}
            </button>
          </form>
        </>
      ) : (
        <EditarUsuario
          usuario={usuarioSeleccionado}
          token={token}
          onCerrar={() => setUsuarioSeleccionado(null)}
          onActualizar={manejarActualizarUsuario}
        />
      )}
    </div>
  );
}

export default UsuariosLista;
