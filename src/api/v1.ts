import axios from 'axios';

const backendUrl = import.meta.env.PROD ? 'https://receita.gunno.io/v1' : 'http://localhost:3000/v1';

const apiV1 = axios.create({
  baseURL: backendUrl,
  headers: {
      'Content-Type': 'application/json',
  },
});


apiV1.interceptors.response.use(
  response => response,

  async (error)  => {
    if (!error.response) {
      return Promise.reject({
        status: 500,
        message: 'Servidor indisponível. Por favor, tente novamente mais tarde.',
      })
    }

    const status = error.response.status;
    const data = error.response.data;

    if(status === 400) {
      return Promise.reject({
        status,
        message: data.message || 'Requisição inválida. Verifique os dados enviados.',
      });
    }

    if(status === 401) {
      localStorage.removeItem('token');

      if(window.location.pathname !== '/') {
        window.location.href = '/';
      }

      return Promise.reject({
        status,
        message: 'Não autorizado. Por favor, faça login para acessar este recurso.',
      });
    }

    if(status === 404){
      return Promise.reject({
        status,
        message: 'Recurso não encontrado. Verifique a URL ou o recurso solicitado.',
      }); 
    }

    if(status >= 500) {
      return Promise.reject({
        status,
        message: 'Erro no servidor. Por favor, tente novamente mais tarde.',
      });
    }

    return Promise.reject({
      status,
      message: data.message || 'Ocorreu um erro. Por favor, tente novamente.',
    });

  }
)

apiV1.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');

  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }

  return config;
})

export default apiV1;