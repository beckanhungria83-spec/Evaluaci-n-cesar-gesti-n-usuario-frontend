import apiClient from '../api/axiosConfig';

const REGISTER_URL = import.meta.env.VITE_AUTH_REGISTER_ENDPOINT || '/api/usuarios/registro';
const LOGIN_URL = import.meta.env.VITE_AUTH_LOGIN_ENDPOINT || '/api/usuarios/login';
const SOLICITAR_RECUPERACION_URL =
  import.meta.env.VITE_AUTH_SOLICITAR_RECUPERACION_ENDPOINT || '/api/usuarios/recuperar-password/solicitar';
const CAMBIAR_PASSWORD_URL =
  import.meta.env.VITE_AUTH_CAMBIAR_PASSWORD_ENDPOINT || '/api/usuarios/recuperar-password/cambiar';
const CONSULTAR_ROL_URL =
  import.meta.env.VITE_USUARIO_CONSULTAR_ROL_ENDPOINT || '/api/usuarios/consultar-rol';
const MI_ROL_URL =
  import.meta.env.VITE_USUARIO_MI_ROL_ENDPOINT || '/api/usuarios/mi-rol';

export const registrarUsuarioService = async (datosFormulario, archivoFoto) => {
  const formData = new FormData();
  formData.append('identificacion', datosFormulario.identificacion);
  formData.append('nombres', datosFormulario.nombres);
  formData.append('apellidos', datosFormulario.apellidos);
  formData.append('correo', datosFormulario.correo);
  formData.append('username', datosFormulario.username);
  formData.append('tipo', datosFormulario.tipo);

  if (archivoFoto) {
    formData.append('fileFoto', archivoFoto);
  }

  const response = await apiClient.post(REGISTER_URL, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};

export const loginService = async (credenciales) => {
  const response = await apiClient.post(LOGIN_URL, {
    username: credenciales.username,
    password: credenciales.password,
  });

  return response.data;
};

export const solicitarCodigoRecuperacionService = async (correo) => {
  const response = await apiClient.post(SOLICITAR_RECUPERACION_URL, {
    correo,
  });

  return response.data;
};

export const cambiarPasswordRecuperacionService = async (correo, codigo, nuevaPassword) => {
  const response = await apiClient.post(CAMBIAR_PASSWORD_URL, {
    correo,
    codigo,
    nuevaPassword,
  });

  return response.data;
};

export const consultarRolUsuarioService = async (busqueda) => {
  const response = await apiClient.get(CONSULTAR_ROL_URL, {
    params: { busqueda },
  });

  return response.data;
};

export const consultarMiRolService = async () => {
  const response = await apiClient.get(MI_ROL_URL);
  return response.data;
};