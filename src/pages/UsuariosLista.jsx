import React, { useEffect, useState } from 'react';
import axios from 'axios';
import EditarUsuario from './EditarUsuario';
import './../Estilos/UsuariosLista.css'

function UsuariosLista() {
  const [usuarios, setUsuarios] = useState([]);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // Obtener token una sola vez
  const usuarioGuardado = localStorage.getItem('usuario');
  const token = usuarioGuardado ? JSON.parse(usuarioGuardado).token : null;

  useEffect(() => {
    if (!token) {
      setError('No autenticado');
      setCargando(false);
      return;
    }
    setCargando(true);
    axios.get('http://localhost:3001/usuarios/', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      setUsuarios(res.data);
      setError(null);
    })
    .catch(err => {
      setError(err.response?.data?.error || 'Error al obtener usuarios');
    })
    .finally(() => {
      setCargando(false);
    });
  }, [token]);

  const manejarEditar = (usuario) => {
    setUsuarioSeleccionado(usuario);
  };

  const manejarCerrarEditar = () => {
    setUsuarioSeleccionado(null);
  };

  const manejarActualizarUsuario = (usuarioActualizado) => {
    setUsuarios(usuarios.map(u => u.id === usuarioActualizado.id ? usuarioActualizado : u));
    setUsuarioSeleccionado(null);
  };

  if (cargando) return <p>Cargando usuarios...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div className="usuarios-lista-container">
      {!usuarioSeleccionado ? (
        <>
          <h2>Lista de usuarios</h2>
          <ul>
            {usuarios.map(u => (
              <li key={u.id}>
                <div className="info">
                  <strong>{u.nombre}</strong>
                  <span>{u.email}</span>
                  <span>{u.role}</span>
                </div>
                <button className="btn-editar" onClick={() => manejarEditar(u)}>Editar</button>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <EditarUsuario
          usuario={usuarioSeleccionado}
          token={token}
          onCerrar={manejarCerrarEditar}
          onActualizar={manejarActualizarUsuario}
        />
      )}
    </div>
  );
  
  
}

export default UsuariosLista;








