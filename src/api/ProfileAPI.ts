import api from "@/lib/axios"
import { isAxiosError } from "axios"
import type { UpdateCurrentUserPasswordFormType, UserProfileFormType } from "../types"

// ACA SOLO SE HACEN LAS PETICIONES AL BACKEND SIN HACER COMPROBACIONES

// para actualizar datos del perfil nombre o email
export async function updateProfile(formData: UserProfileFormType) {
    try {
        //    para no hacer esto  const url = '/auth/profile' y colocar solo url lo puse mejor directo y me ahorro una linea de codigo las dos formas son validas
        // string es el texto que el backend me manda que es un string
        const { data } = await api.put<string>('/auth/profile', formData)
        //    si todo esta bien retornamos los datos
        return data

    } catch (error) {
        if (isAxiosError(error) && error.message) {
            throw new Error(error.response?.data.error)
        }
    }
}

// para actualizar la contraseña desde el perfil de usuario
export async function changePassword(formData: UpdateCurrentUserPasswordFormType) {
    try {
        const { data } = await api.post<string>('/auth/update-password', formData)
        //    si todo esta bien retornamos los datos
        return data

    } catch (error) {
        if (isAxiosError(error) && error.message) {
            throw new Error(error.response?.data.error)
        }
    }
}