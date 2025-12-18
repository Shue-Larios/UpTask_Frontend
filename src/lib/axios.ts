import axios from 'axios'

// hacemos esto solo para tener la URL base y si toca hacer un cambio solo se hace en env
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL
})
// request son los que se envian antes de la peticion por ejemplo lo headers que esperamos en el backend que es el jsonwebtoken
// response son los que se ejecutan despues de la peticion http
api.interceptors.request.use(config => {
    // obtenemos el token de autenticacion del localStorage
    const token = localStorage.getItem('AUTH_TOKEN')

    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

export default api