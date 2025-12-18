import api from "@/lib/axios";
import { dashboardProjectShema, editProjectSchema, projectSchema, type Project, type ProjectFormData } from "@/types/index";
import { isAxiosError } from "axios";


// lo vamos hacer aca para que todos los llamados esten en un solo lugar 

export async function createProject(formData: ProjectFormData) {
    // para crear el poryecto tiene que ser un post
    try {
        // axios siempre me retorna las respuesta en data
        // api es mi url base
        const { data } = await api.post('/projects', formData)
        // para mandar a la funcion principal la respuesta de la api
        return data

    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}


// obtener todo los proyectos
export async function getProjects() {
    // obtenemos el token de autenticacion del localStorage
    // Tocaria hacer esto si solamente lo ocuparia en un funcion pero lo hago global para evitar escribir el mismo codigo varias veces esta en axios.ts
    // const token = localStorage.getItem('AUTH_TOKEN')
    // para crear el poryecto tiene que ser un post
    try {
        // axios siempre me retorna las respuesta en data
        // api es mi url base
        const { data } = await api('/projects'
            // junto con el const token tocaria hacerlo si solo seria hacerlo en una funcion pero si es varias mejor de forma global
            //      {
            //     // aca va la configuracion de axios para mandar el token por bearer
            //     headers: {
            //         // se escribe Bearer por que asi lo mandan tanto postam como thunderClient y en el backend quitiamos esta palabra
            //         Authorization: `Bearer ${token}`
            //     }
            // }
        )

        // comprobamos los datos que vienen de la api (data) con los que Schema de zod dashboardProjectShema
        const response = dashboardProjectShema.safeParse(data)
        if (response.success) {
            // para mandar a la funcion principal la respuesta de la api
            return response.data
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}


// // obtener el proyecto por el id y poder actualizarlo
export async function getProjectById(id: Project['_id']) {
    // para crear el poryecto tiene que ser un post
    try {
        // axios siempre me retorna las respuesta en data
        // api es mi url base 
        const { data } = await api(`/projects/${id}`)
        const response = editProjectSchema.safeParse(data)
        if (response.success) {
            return response.data
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

// // obtener toda la informacion del  proyecto por su id
export async function getFullProject(id: Project['_id']) {
    // para crear el poryecto tiene que ser un post
    try {
        // axios siempre me retorna las respuesta en data
        // api es mi url base 
        const { data } = await api(`/projects/${id}`)
        const response = projectSchema.safeParse(data)
        if (response.success) {
            return response.data
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}


// hacemos type aparte para la funcion de abajo
type ProjectAPIType = {
    formData: ProjectFormData,
    projectId: Project['_id']
}

// actualizar proyecto por el id
export async function updateProject({ formData, projectId }: ProjectAPIType) {
    // para crear el poryecto tiene que ser un post
    try {
        // axios siempre me retorna las respuesta en data
        // api es mi url base 
        // peticion tipo put para actualizar projectId es completar la URL y los datos para actualizar van en formData
        //    <string> como generic le digo que va hacer de tipo string la respuesta que viene de la ap
        const { data } = await api.put<string>(`/projects/${projectId}`, formData)
        // para mandar a la funcion principal la respuesta de la api
        return data

    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

// para eliminar un proyecto
export async function deleteProject(id: Project['_id']) {
    // para crear el poryecto tiene que ser un post
    try {
        // axios siempre me retorna las respuesta en data
        // api es mi url base 
        //    <string> como generic le digo que va hacer de tipo string la respuesta que viene de la ap
        const { data } = await api.delete<string>(`/projects/${id}`)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}
