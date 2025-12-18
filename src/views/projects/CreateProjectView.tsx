import { Link, useNavigate } from "react-router-dom"
import { useForm } from 'react-hook-form'
import { useMutation } from '@tanstack/react-query'
import { ProjectForm } from "@/components/projects/ProjectForm"
import type { ProjectFormData } from "@/types/index"
import { createProject } from "@/api/ProjectAPI"
import { toast } from "react-toastify"



export const CreateProjectView = () => {

    const navigate = useNavigate()

    // valores iniciales
    const initialValues: ProjectFormData = {
        projectName: "",
        clientName: "",
        description: ""
    }
    // esta en el archivo word 
    const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: initialValues })

    // mutate de React Query
    // esta mutate siempre hay que llamarlo ya sea en una funcion creada o no
    // codigo base de las mutaciones asi tal cual son todas
    const { mutate } = useMutation({
        // mutationFn es la funcion que se va a mandar a llamar
        // aunque la funcion ocupe enviar parametros aca no se ponen solo se pone la funcion
        mutationFn: createProject,
        // si hay un error ejecuto el callback
        onError: (error) => {
            toast.error(error.message)
        },
        // si la mutation se hizo de forma correcta y data es lo que estamos retornando de la funcion que llamamos
        onSuccess: (data) => {
            toast.success(data)
            navigate("/")
        }
    })


    // funcion para el submit del formulario
    const handleForm = async (formData: ProjectFormData) => {
        //   mando a llamar la mutacion de Raact Query
        // mutateAsync es funcion de React Query y adentro paso los datos que necesita la funcion
        // si uso mutate no ocupa async/await por que React Query lo hace el mismo
        mutate(formData)
    }


    return (
        <>
            <div className="max-w-3xl mx-auto">
                <h1 className="text-5xl font-black ">Crear Proyectos</h1>
                <p className="text-2xl font-light text-gray-500 mt-5">Llena el siguiente formulario para crear un proyecto</p>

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

                    <input type="submit" value="Crear Proyecto" className=" bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-3 uppercase font-bold cursor-pointer transition-colors" />
                </form>
            </div>
        </>
    )
}
