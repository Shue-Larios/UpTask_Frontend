import { isAxiosError } from "axios";
import type { NoteFromDataType, NotesType, Project, Task } from "../types";
import api from "@/lib/axios";

type NoteAPIType = {
    formData: NoteFromDataType
    projectId: Project['_id']
    taskId: Task['_id']
    noteId: NotesType['_id']
}

// funcion para crear la nota
export async function createNote({ projectId, taskId, formData }: Pick<NoteAPIType, 'projectId' | 'taskId' | 'formData'>) {
    try {
        const url = `/projects/${projectId}/task/${taskId}/notes`
        // formData son los valores que manda el usuario a la peticion
        // como solo retorna un mensaje se tipo string no nos complicamos y lo ponemos asi
        const { data } = await api.post<string>(url, formData)
        return data
    } catch (error) {
        // estos son errores que vienen desde el backend
        if (isAxiosError(error) && error.response) {
            // cuando hay errores en axios
            throw new Error(error.response.data.error);
        }
    }
}

// funcion para eliminar la nota
export async function deleteNote({ projectId, taskId, noteId }: Pick<NoteAPIType, 'projectId' | 'taskId' | 'noteId'>) {
    try {
        const url = `/projects/${projectId}/task/${taskId}/notes/${noteId}`
        // como solo retorna un mensaje se tipo string no nos complicamos y lo ponemos asi
        const { data } = await api.delete<string>(url)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            // cuando hay errores en axios
            throw new Error(error.response.data.error);
        }
    }
}