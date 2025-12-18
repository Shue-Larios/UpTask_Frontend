import api from "@/lib/axios";
import { isAxiosError } from "axios";
import { teamMembersSchema, type Project, type teamMemberFormType, type teamMemberType } from "../types";



// para buscar el colaborador por su id
export async function findUserByEmail({ projectId, formData }: { projectId: Project['_id'], formData: teamMemberFormType }) {
    try {
        const url = `/projects/${projectId}/team/find`
        // como es un post ocupa la url y los datos que se mandan
        const { data } = await api.post(url, formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            // cuando hay errores en axios
            throw new Error(error.response.data.error);
        }
    }
}

// para agregar el colaborador al proyecto
export async function addUserToProject({ projectId, id }: { projectId: Project['_id'], id: teamMemberType['_id'] }) {
    try {
        const url = `/projects/${projectId}/team`
        // como es un post ocupa la url y los datos que se mandan y como el id viene como string pero la api lo espera como objeto
        const { data } = await api.post<string>(url, { id })
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            // cuando hay errores en axios
            throw new Error(error.response.data.error);
        }
    }
}

// para remover un colaborador del proyecto
export async function removeUserFromProject({ projectId, userId }: { projectId: Project['_id'], userId: teamMemberType['_id'] }) {
    try {
        // como el un .delete tiene que ir exacto la url para que sea borrada
        const url = `/projects/${projectId}/team/${userId}`
        // como solo es un mensaje que nos regresa le pongo string
        const { data } = await api.delete<string>(url)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            // cuando hay errores en axios
            throw new Error(error.response.data.error);
        }
    }
}



// para obtener todos los colaboradores del proyecto
export async function getProjectTeam(projectId: Project['_id']) {
    try {
        const url = `/projects/${projectId}/team`
        // es una peticion de tipo get
        const { data } = await api(url)
        const responde = teamMembersSchema.safeParse(data)
        if (responde.success) {
            return responde.data
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            // cuando hay errores en axios
            throw new Error(error.response.data.error);
        }
    }
}