import api from "@/lib/axios";
import { isAxiosError } from "axios";
import { userSchema, type checkPasswordFormType, type confirmToken, type ForgotPasswordForm, type NewPasswordFormType, type RequestConfirmationCodeForm, type UserLoginForm, type UserRegistrationForm } from "../types";

// TODO LO QUE DICE "API" SON LOS QUE HACEN EL LLAMADO AL BACKEND Y
// estas funciones estan llamadas por las mutaciones useMutate
// ACA SOLO SE HACEN LAS PETICIONES AL BACKEND SIN HACER COMPROBACIONES


// para crear cuenta
// estas funciones van puestas en el mutate de useMutation
export async function createAccount(formData: UserRegistrationForm) {
    try {
        const url = '/auth/create-account'
        // esto es el texto que el backend me manda que es un string
        const { data } = await api.post<string>(url, formData)
        //    si todo esta bien retornamos los datos
        return data

    } catch (error) {
        if (isAxiosError(error) && error.message) {
            throw new Error(error.response?.data.error)
        }
    }
}

// para confirmar cuenta
export async function confirmAccount(formData: confirmToken) {
    try {
        const url = '/auth/confirm-account'
        // esto es el texto que el backend me manda que es un string
        const { data } = await api.post<string>(url, formData)
        //    si todo esta bien retornamos los datos
        return data

    } catch (error) {
        if (isAxiosError(error) && error.message) {
            throw new Error(error.response?.data.error)
        }
    }
}


// para solicitar un nuevo codigo
export async function requestConfirmationCode(formData: RequestConfirmationCodeForm) {
    try {
        const url = '/auth/request-code'
        // esto es el texto que el backend me manda que es un string
        const { data } = await api.post<string>(url, formData)
        //    si todo esta bien retornamos los datos
        return data

    } catch (error) {
        if (isAxiosError(error) && error.message) {
            throw new Error(error.response?.data.error)
        }
    }
}

// para iniciar sesion
export async function autenticateUser(formData: UserLoginForm) {
    try {
        const url = '/auth/login'
        // esto es el texto que el backend me manda que es un string
        const { data } = await api.post<string>(url, formData)
        // setItem para guardar la informacion en el localStorage y el otro son los datos que vamos almacenar
        localStorage.setItem('AUTH_TOKEN', data)
        //    si todo esta bien retornamos los datos que seria el json web token
        return data
    } catch (error) {
        if (isAxiosError(error) && error.message) {
            throw new Error(error.response?.data.error)
        }
    }
}

// para reestablecer la contraseña si la he olvidado solo pide el correo para mandar la informacion
// pide el email esnta funcion despues verifica el token (validateToken) y despues actualiza el password(updatePasswordWithToken)
export async function forgotPassword(formData: ForgotPasswordForm) {
    try {
        // hago la peticion
        const url = 'auth/forgot-password'
        // esto es el texto que el backend me manda que es un string
        const { data } = await api.post<string>(url, formData)
        //  si todo esta bien retornamos los datos
        return data

    } catch (error) {
        if (isAxiosError(error) && error.message) {
            throw new Error(error.response?.data.error)
        }
    }
}


// para Validar el token
export async function validateToken(formData: confirmToken) {
    try {
        // hago la peticion
        const url = 'auth/validate-token'
        // esto es el texto que el backend me manda que es un string
        const { data } = await api.post<string>(url, formData)
        //  si todo esta bien retornamos los datos
        return data

    } catch (error) {
        if (isAxiosError(error) && error.message) {
            throw new Error(error.response?.data.error)
        }
    }
}

// actualizada la contraseña  ya en la base de datos
export async function updatePasswordWithToken({ formData, token }: { formData: NewPasswordFormType, token: confirmToken['token'] }) {
    try {
        // hago la peticion
        const url = `auth/update-password/${token}`
        // esto es el texto que el backend me manda que es un string
        const { data } = await api.post<string>(url, formData)
        //  si todo esta bien retornamos los datos
        return data

    } catch (error) {
        if (isAxiosError(error) && error.message) {
            throw new Error(error.response?.data.error)
        }
    }
}


// para Validar si el usuario esta autenticado
export async function getUser() {
    try {
        const { data } = await api.get('/auth/user')
        const response = userSchema.safeParse(data)
        if (response.success) {
            return response.data
        }
    } catch (error) {
        if (isAxiosError(error) && error.message) {
            throw new Error(error.response?.data.error)
        }
    }
}

// valida si la contraseña es igual al momento de eliminar proyecto
export async function checkPassword(formData: checkPasswordFormType) {
    try {
        // hago la peticion
        const url = 'auth/check-password'
        // esto es el texto que el backend me manda que es un string
        const { data } = await api.post<string>(url, formData)
        //  si todo esta bien retornamos los datos
        console.log(data);

    } catch (error) {
        if (isAxiosError(error) && error.message) {
            throw new Error(error.response?.data.error)
        }
    }
}