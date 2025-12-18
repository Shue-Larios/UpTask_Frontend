import { useForm } from "react-hook-form";
import {  useParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import type { teamMemberFormType } from "@/types/index";
import { ErrorMessage } from "../ErrorMessage";
import { findUserByEmail } from "@/api/TeamAPI";
import { SearchResult } from "./SearchResult";

export default function AddMemberForm() {

  

    const initialValues: teamMemberFormType = {
        email: ''
    }
    const params = useParams()
    const projectId = params.projectId!

    const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: initialValues })

    //   yo quiero el objeto de mutacion completo por eso aca se pone mutation para poder usar la mutacion dentro del codigo html
    const mutation = useMutation({
        mutationFn: findUserByEmail,
        // en este caso pueda que no ocupo los onError o el onSuscces para poder hacerlos por separado
    })

    const handleSearchUser = async (formData: teamMemberFormType) => {
        const data = {
            projectId,
            formData
        }
        mutation.mutate(data)
    }

    const resetData = () => {
        // para resetear el formulario
        reset()
        // para resetear la mutation
        mutation.reset()

    }


    return (
        <>

            <form
                className="mt-10 space-y-5"
                onSubmit={handleSubmit(handleSearchUser)}
                noValidate
            >

                <div className="flex flex-col gap-3">
                    <label
                        className="font-normal text-2xl"
                        htmlFor="name"
                    >E-mail de Usuario</label>
                    <input
                        id="name"
                        type="text"
                        placeholder="E-mail del usuario a Agregar"
                        className="w-full p-3  border-gray-300 border"
                        {...register("email", {
                            required: "El Email es obligatorio",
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
                    className=" bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-3  text-white font-black  text-xl cursor-pointer"
                    value='Buscar Usuario'
                />
            </form>

            <div className="mt-5">
                {/* para mostrar datos en el html que vienen en la mutation o mutate */}
                {mutation.isPending && <p className="text-center ">Cargando...</p>}
                {/* en caso de un error */}
                {mutation.error && <p className="text-center ">{mutation.error.message} </p>}
                {/* si tenemos informacion correcta */}
                {mutation.data && <SearchResult user={mutation.data} reset={resetData} />}
            </div>


        </>

    )
}