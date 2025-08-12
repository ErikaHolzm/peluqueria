import React, { useState } from 'react';
import axios from 'axios';
import './../Estilos/EditarUsuario.css';

function EditarUsuario({ usuario, token, onCerrar, onActualizar }) {
  const [nombre, setNombre] = useState(usuario.nombre);
  const [email, setEmail] = useState(usuario.email);
  const [role, setRole] = useState(usuario.role);
  const [error, setError] = useState(null);
  const [guardando, setGuardando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGuardando(true);
    setError(null);

    try {
        const res = await axios.put(
            `http://localhost:3001/usuarios/${usuario.id}`, 
            { nombre, email, role },
            { headers: { Authorization: `Bearer ${token}` } }
          );
          

      onActualizar(res.data); // Actualizar datos en la lista
    } catch (err) {
      setError(err.response?.data?.error || 'Error al actualizar usuario');
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="editar-usuario-container">
      <h3>Editar Usuario: {usuario.nombre}</h3>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit} className="editar-usuario-form">
        <label>Nombre: </label>
        <input 
          value={nombre} 
          onChange={e => setNombre(e.target.value)} 
          required 
          className="input-text"
        />

        <label>Email: </label>
        <input 
          type="email" 
          value={email} 
          onChange={e => setEmail(e.target.value)} 
          required 
          className="input-text"
        />

        <label>Rol: </label>
        <select 
          value={role} 
          onChange={e => setRole(e.target.value)} 
          required 
          className="select-role"
        >
          <option value="user">Usuario</option>
          <option value="admin">Admin</option>
        </select>

        <button type="submit" disabled={guardando} className="btn-guardar">
          {guardando ? 'Guardando...' : 'Guardar cambios'}
        </button>
        <button 
          type="button" 
          onClick={onCerrar} 
          className="btn-cancelar"
        >
          Cancelar
        </button>
      </form>
    </div>
  );
}

export default EditarUsuario;

