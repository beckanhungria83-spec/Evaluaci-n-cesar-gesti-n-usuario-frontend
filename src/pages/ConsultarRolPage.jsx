import { useState } from 'react';
import { Link } from 'react-router-dom';
import { consultarRolUsuarioService } from '../services/authService';

export const ConsultarRolPage = () => {
  const [busqueda, setBusqueda] = useState('');
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState('');

  const handleConsultar = async (e) => {
    e.preventDefault();
    setError('');
    setResultado(null);

    const data = await consultarRolUsuarioService(busqueda);

    if (!data || !data.tipo) {
      setError('Usuario no encontrado');
      return;
    }

    setResultado(data);
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '500px' }}>
      <div className="card shadow-sm">
        <div className="card-header text-white azulSena">
          <h5 className="mb-0">Consultar Rol (Instructor o Aprendiz)</h5>
        </div>
        <div className="card-body">
          <form onSubmit={handleConsultar}>
            <div className="mb-3">
              <label className="form-label">Correo, Usuario o Identificación</label>
              <input
                type="text"
                className="form-control"
                placeholder="Ej: juan@correo.com o 1061..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn text-white verdeSena w-100">
              Consultar Usuario
            </button>
          </form>

          {error && <div className="alert alert-danger mt-3">{error}</div>}

          {resultado && (
            <div className="alert alert-info mt-3 mb-0">
              <p className="mb-1">
                <strong>Nombre:</strong> {resultado.nombres} {resultado.apellidos}
              </p>
              <p className="mb-1">
                <strong>Usuario:</strong> {resultado.username}
              </p>
              <p className="mb-1">
                <strong>Estado:</strong> {resultado.estado}
              </p>
              <p className="mb-0">
                <strong>Rol:</strong>{' '}
                <span className="badge bg-success fs-6">{resultado.tipo}</span>
              </p>
            </div>
          )}

          <div className="mt-3 text-center">
            <Link to="/login">Ir a Iniciar Sesión</Link>
          </div>
        </div>
      </div>
    </div>
  );
};