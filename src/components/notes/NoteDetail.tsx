import { deleteNote } from "@/api/NoteAPI"
import { useAuth } from "@/hooks/useAuth"
import type { NotesType } from "@/types/index"
import { formatDate } from "@/utils/utils"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useMemo } from "react"
import { useLocation, useParams } from "react-router-dom"
import { toast } from "react-toastify"

type NoteDetailProps = {
    note: NotesType
}

export const NoteDetail = ({ note }: NoteDetailProps) => {

    // para mostrar el boton de eliminar la nota solo del que hizo la nota y esta autenticado
    const { data, isLoading } = useAuth()

    const queryClient = useQueryClient()

    const param = useParams()
    const projectId = param.projectId!

    const location = useLocation()
    const queryParams = new URLSearchParams(location.search)
    // para obtener solo el valor
    const taskId = queryParams.get('viewTask')!



    // comparamos la informacion del usuario autenticado con la informacion completa de la nota que trae el id el usuario que la creo
    const canDelete = useMemo(() => data?._id === note.createdBy._id, [data])

    console.log(note._id, "notas");


    const { mutate } = useMutation({
        mutationFn: deleteNote,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (data) => {
            toast.success(data)
            // para tener las notas actualizadas despues de eliminar una
            queryClient.invalidateQueries({ queryKey: ['task', taskId] })
        }
    })



    if (isLoading) return 'Cargando...'
    return (
        <div className="p-3 flex justify-between items-center">
            <div>
                <p><span className="font-bold">{note.createdBy.name} </span><br />
                    {note.content}
                </p>
                <p className="text-xs text-slate-500">{formatDate(note.createdAt)} </p>
            </div>
            {/* si viene como true muestra el boton */}
            {canDelete && (
                <button className="bg-red-400 hover:bg-red-500 cursor-pointer p-2 text-xs text-white font-bold transition-colors rounded-md"
                    onClick={() => mutate({
                        projectId,
                        taskId,
                        noteId: note._id
                    })}>Eliminar</button>
            )}
        </div>
    )
}
