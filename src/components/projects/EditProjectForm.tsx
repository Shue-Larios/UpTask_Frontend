import { Link, useNavigate } from "react-router-dom"
import { ProjectForm } from "./ProjectForm"
import type { Project, ProjectFormData } from "@/types/index"
import { useForm } from "react-hook-form"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateProject } from "@/api/ProjectAPI"
import { toast } from "react-toastify"

type EditProjectFormProps = {
    data: ProjectFormData
    projectId: Project['_id']
}

export const EditProjectForm = ({ data, projectId }: EditProjectFormProps) => {

    const navigate = useNavigate()

    // esta en el archivo word 
    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
            projectName: data.projectName,
            clientName: data.clientName,
            description: data.description
        }
    })

    const queryClient = useQueryClient()

    const { mutate } = useMutation({
        mutationFn: updateProject,
        // codigo que se ejecuta si hay un error
        onError: (error) => {
            // todos los errores siempre vienen en error.message
            toast.error(error.message)
        },
        // codigo que se ejecuta si todo sale bien
        onSuccess: (data) => {
            // invalidateQueries le deCImos que haga otro llamado a la api para tener los datos siempre actualizados
            // queryKey siempre se le va a pasar un arreglo y ahi le decimos que querie eliminar los datos y que haga uno nuevo Y etas key son las que declaramos en el useQuery
            // en pocas palabras estas lineas hace una consulta nueva una ves se haga el cambio
            queryClient.invalidateQueries({ queryKey: ['projects'] })
            queryClient.invalidateQueries({ queryKey: ['editProject', projectId] })
            toast.success(data)
            navigate('/')
        }
    })

    const handleForm = async (formData: ProjectFormData) => {
        // agrupamos los datos que necesitamos en una soloo variable para poder usarla en mutate
        const data = {
            formData,
            projectId
        }
        // como mutate solo permite una variable
        mutate(data)
    }

    return (
        <>
            <div className="max-w-3xl mx-auto">
                <h1 className="text-5xl font-black ">Editar Proyecto</h1>
                <p className="text-2xl font-light text-gray-500 mt-5">Llena el siguiente formulario para editar el proyecto</p>

                <nav className="my-5">
                    <Link
                        to='/'
                        className="bg-purple-400 hover:bg-purple-500 px-10 py-3 text-white text-xl font-bold cursor-pointer transition-colors"
                    >Volver a Proyectos</Link>
                </nav>

                {/* Formulario */}
                <form action="" className="mt-10 bg-white shadow-lg p-10 rounded-lg"
                    onSubmit={handleSubmit(handleForm)}
                    // para evitar la validacion de HTML5 y hacerla con react hook from 
                    noValidate>

                    {/* renderizamos el componente que hicimos con los campos del formualrio */}
                    <ProjectForm
                        register={register}
                        errors={errors}
                    />

                    <input type="submit" value="Guardar Cambios" className=" bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-3 uppercase font-bold cursor-pointer transition-colors" />
                </form>
            </div>
        </>
    )
}
