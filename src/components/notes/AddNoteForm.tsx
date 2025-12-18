import type { NoteFromDataType } from "@/types/index"
import { useForm } from "react-hook-form"
import { ErrorMessage } from "../ErrorMessage"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createNote } from "@/api/NoteAPI"
import { toast } from "react-toastify"
import { useLocation, useParams } from "react-router-dom"

export const AddNoteForm = () => {

    // para obtener el proyecto de la url
    const param = useParams()
    // con el signo garantizamos que el projectId va a existir
    const projectId = param.projectId!

    // para el id de la tarea utilizamos location xk nosotros agregamos ese query a la url
    const location = useLocation()


    const queryParams = new URLSearchParams(location.search)
    // para obtener solo el valor
    const taskId = queryParams.get('viewTask')!


    const initialValues: NoteFromDataType = {
        content: ""
    }

    const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: initialValues })

    const queryClient = useQueryClient()

    // mutacion para crear la nota
    const { mutate } = useMutation({
        mutationFn: createNote,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (data) => {
            // reiniciamos el formulario de la nota
            reset()
            toast.success(data)
            // invalidamos los queries
            queryClient.invalidateQueries({ queryKey: ['task', taskId], })
        }
    })


    const handleAddNNote = (formData: NoteFromDataType) => {
        mutate({
            projectId,
            taskId,
            formData
        })
    }

    return (

        <form
            onSubmit={handleSubmit(handleAddNNote)}
            className="space-y-3"
            noValidate>
            <div className="flex flex-col gap-2 ">
                <label htmlFor="content" className="font-bold">Crear Nota</label>
                <input
                    id="content"
                    type="text"
                    placeholder="Contenido de la nota"
                    className="ww-full p-3 border boder-gray-300"
                    // para registrar el campo
                    {...register('content', {
                        required: "El contenido de la nota es obligatorio"
                    })}
                />
                {/* si hay errores en content */}
                {errors.content && (
                    <ErrorMessage>{errors.content.message} </ErrorMessage>
                )}
            </div>

            <input type="submit"
                value='Crear Nota'
                className="bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-2 text-white font-black cursor-pointer" />
        </form>
    )
}
