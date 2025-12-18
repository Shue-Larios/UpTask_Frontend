import { useForm } from "react-hook-form"
import { ErrorMessage } from "../ErrorMessage"
import type { UserProfileFormType, UserType } from "@/types/index"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateProfile } from "@/api/ProfileAPI"
import { toast } from "react-toastify"

type ProfileFormProps = {
    data: UserType
}



export const ProfileForm = ({ data }: ProfileFormProps) => {
    // queremos que el formulario se llene con la informacion que estamos obteniendo
    // UserProfileFormType para darle un type al register
    const { register, handleSubmit, formState: { errors } } = useForm<UserProfileFormType>({ defaultValues: data })

    // para invalidar los query
    const queryClient = useQueryClient()

    // la mutacion
    const { mutate } = useMutation({
        // al funcion que vamos a ejecutar esta esta en ProfileApi
        mutationFn: updateProfile,
        onError: (error) => {
            // el error que me puede mandar el backend o la peticion
            toast.error(error.message)
        },
        onSuccess: (data) => {
            // la data me la devuelve la funcion llamanda en mutationFn que es la respuesta del backend
            toast.success(data)
            // invalidar el query
            queryClient.invalidateQueries({ queryKey: ['user'] })
        }
    })

    const handleEditProfile = (formData: UserProfileFormType) => mutate(formData)

    return (
        <>
            <div className="mx-auto max-w-3xl g">
                <h1 className="text-5xl font-black ">Mi Perfil</h1>
                <p className="text-2xl font-light text-gray-500 mt-5">Aquí puedes actualizar tu información</p>

                <form
                    onSubmit={handleSubmit(handleEditProfile)}
                    className=" mt-14 space-y-5  bg-white shadow-lg p-10 rounded-l"
                    noValidate
                >
                    <div className="mb-5 space-y-3">
                        <label
                            className="text-sm uppercase font-bold"
                            htmlFor="name"
                        >Nombre</label>
                        <input
                            id="name"
                            type="text"
                            placeholder="Tu Nombre"
                            className="w-full p-3  border border-gray-200"
                            {...register("name", {
                                required: "Nombre de usuario es obligatoro",
                            })}
                        />
                        {errors.name && (
                            <ErrorMessage>{errors.name.message}</ErrorMessage>
                        )}
                    </div>

                    <div className="mb-5 space-y-3">
                        <label
                            className="text-sm uppercase font-bold"
                            htmlFor="password"
                        >E-mail</label>
                        <input
                            id="text"
                            type="email"
                            placeholder="Tu Email"
                            className="w-full p-3  border border-gray-200"
                            {...register("email", {
                                required: "EL e-mail es obligatorio",
                                pattern: {
                                    value: /\S+@\S+\.\S+/,
                                    message: "E-mail no válido",
                                },
                            })}
                        />
                        {errors.email && (
                            <ErrorMessage>{errors.email.message}</ErrorMessage>
                        )}
                    </div>
                    <input
                        type="submit"
                        value='Guardar Cambios'
                        className="bg-fuchsia-600 w-full p-3 text-white uppercase font-bold hover:bg-fuchsia-700 cursor-pointer transition-colors"
                    />
                </form>
            </div>
        </>
    )
}


