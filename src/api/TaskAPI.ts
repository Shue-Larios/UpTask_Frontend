import api from "@/lib/axios";
import { taskSchema, type Project, type Task, type TaskFormData } from "../types";
import { isAxiosError } from "axios";

type TaskAPI = {
    formData: TaskFormData
    projectId: Project['_id']
    taskId: Task['_id']
    status: Task['status']
}

// para crear tareas
// le pongo pick aca por que posiblemente el TaskAPI crezca y entonces solo quiero esos campos
export async function createTask({ formData, projectId }: Pick<TaskAPI, 'formData' | 'projectId'>) {
    try {

        const url = `/projects/${projectId}/tasks`
        const { data } = await api.post<string>(url, formData)
        // esta data es la que retorna la api
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            // cuando hay errores en axios
            throw new Error(error.response.data.error);
        }
    }
}

// funcion para obtener la tarea a editar 
// le pongo pick aca por que posiblemente el TaskAPI crezca y entonces solo quiero esos campos
export async function getTaskById({ projectId, taskId }: Pick<TaskAPI, 'projectId' | 'taskId'>) {
    try {
        const url = `/projects/${projectId}/tasks/${taskId}`
        const { data } = await api(url)


        // con zod se usan los Schema
        const response = taskSchema.safeParse(data)
        // si es correcto revolvemos solamente la data
        if (response.success) {
            return response.data
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            // cuando hay errores en axios
            throw new Error(error.response.data.error);
        }
    }
}

// funcion para editar las tareas
export async function updateTask({ projectId, taskId, formData }: Pick<TaskAPI, 'projectId' | 'taskId' | 'formData'>) {
    try {
        const url = `/projects/${projectId}/tasks/${taskId}`
        const { data } = await api.put<string>(url, formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            // cuando hay errores en axios
            throw new Error(error.response.data.error);
        }
    }
}

// funcion para eliminar una tarea
export async function deleteTask({ projectId, taskId }: Pick<TaskAPI, 'projectId' | 'taskId'>) {
    try {
        const url = `/projects/${projectId}/tasks/${taskId}`
        const { data } = await api.delete<string>(url)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            // cuando hay errores en axios
            throw new Error(error.response.data.error);
        }
    }
}


// funcion para actualizar el estado de una tarea
export async function updateStatus({ projectId, taskId, status }: Pick<TaskAPI, 'projectId' | 'taskId' | 'status'>) {
    try {
        const url = `/projects/${projectId}/tasks/${taskId}/status`
        // convertimos el status en un objeto por que si se manda en postman para el backend
        const { data } = await api.post<string>(url, { status })
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            // cuando hay errores en axios
            throw new Error(error.response.data.error);
        }
    }
}
