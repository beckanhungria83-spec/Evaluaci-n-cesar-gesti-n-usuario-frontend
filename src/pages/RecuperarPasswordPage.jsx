import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  solicitarCodigoRecuperacionService,
  cambiarPasswordRecuperacionService,
} from '../services/authService';

export const RecuperarPasswordPage = () => {
  const [paso, setPaso] = useState(1);
  const [correo, setCorreo] = useState('');
  const [codigo, setCodigo] = useState('');
  const [nuevaPassword, setNuevaPassword] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSolicitarCodigo = async (e) => {
    e.preventDefault();
    setError('');
    setMensaje('');

    const data = await solicitarCodigoRecuperacionService(correo);

    if (!data || !data.mensaje) {
      setError('No se pudo enviar el código de recuperación');
      return;
    }

    setMensaje(data.mensaje);
    setPaso(2);
  };

  const handleCambiarPassword = async (e) => {
    e.preventDefault();
    setError('');
    setMensaje('');

    const data = await cambiarPasswordRecuperacionService(correo, codigo, nuevaPassword);

    if (!data || !data.mensaje) {
      setError('No se pudo actualizar la contraseña');
      return;
    }

    setMensaje(data.mensaje);
    setTimeout(() => {
      navigate('/login');
    }, 1500);
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '450px' }}>
      <div className="card shadow-sm">
        <div className="card-header text-white azulSena">
          <h5 className="mb-0">Recuperar Contraseña</h5>
        </div>
        <div className="card-body">
          {error && <div className="alert alert-danger">{error}</div>}
          {mensaje && <div className="alert alert-success">{mensaje}</div>}

          {paso === 1 ? (
            <form onSubmit={handleSolicitarCodigo}>
              <div className="mb-3">
                <label className="form-label">Correo electrónico registrado</label>
                <input
                  type="email"
                  className="form-control"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn text-white verdeSena w-100">
                Enviar código
              </button>
            </form>
          ) : (
            <form onSubmit={handleCambiarPassword}>
              <div className="mb-3">
                <label className="form-label">Código enviado al correo</label>
                <input
                  type="text"
                  className="form-control"
                  value={codigo}
                  onChange={(e) => setCodigo(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Nueva contraseña</label>
                <input
                  type="password"
                  className="form-control"
                  value={nuevaPassword}
                  onChange={(e) => setNuevaPassword(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn text-white verdeSena w-100">
                Cambiar contraseña
              </button>
            </form>
          )}

          <div className="mt-3 text-center">
            <Link to="/login">Volver a iniciar sesión</Link>
          </div>
        </div>
      </div>
    </div>
  );
};