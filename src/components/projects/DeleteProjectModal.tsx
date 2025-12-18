import { Fragment, useState } from 'react';
import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from '@headlessui/react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useForm } from "react-hook-form";
import { ErrorMessage } from '../ErrorMessage';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { checkPassword } from '@/api/AuthAPI';
import type { checkPasswordFormType } from '@/types/index';
import { toast } from 'react-toastify';
import { deleteProject } from '@/api/ProjectAPI';
import { EyeIcon } from '@heroicons/react/20/solid';


export default function DeleteProjectModal() {
    const initialValues: checkPasswordFormType = {
        password: ''
    }
    const location = useLocation()
    const navigate = useNavigate()

    const [showPassword, setShowPassword] = useState(false)

    const queryParams = new URLSearchParams(location.search);
    // este modal se abre gracias al deleteProject agregado a la url
    // obtiene el id del parametro de la url
    const deleteProjectId = queryParams.get('deleteProject')!;
    const show = deleteProjectId ? true : false



    const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: initialValues })

    const queryClient = useQueryClient()

    // mutacion que revisa el password
    const checkUserPasswordMutation = useMutation({
        mutationFn: checkPassword,
        // en caso que genere un error
        onError: (error) => {
            toast.error(error.message)
        }
    })

    // mutacion que elimina el proyecto
    // esta mutate siempre hay que llamarlo ya sea en una funcion creada o no
    const deleteProjectMutation = useMutation({
        mutationFn: deleteProject,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (data) => {
            //   para quitar el parametro de la url y cerrar el modal
            navigate(location.pathname, { replace: true })
            toast.success(data)
            reset()
            // para volver hacer otra peticion a la api y tener actualizado los datos
            queryClient.invalidateQueries({ queryKey: ['projects'] })
        }
    })

    const handleForm = async (formData: checkPasswordFormType) => {
        // para tener multiples mutaciones asi es
        // funciona igual solo que la asincrona si falla el siguiente codsigo no se ejecuta
        await checkUserPasswordMutation.mutateAsync(formData)
        await deleteProjectMutation.mutateAsync(deleteProjectId)
    }


    return (
        <Transition appear show={show} as={Fragment}>
            <Dialog as="div" className="relative z-10" onClose={() => navigate(location.pathname, { replace: true })}>
                <TransitionChild
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-black/60" />
                </TransitionChild>

                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center p-4 text-center">
                        <TransitionChild
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-95"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"
                        >
                            <DialogPanel className="w-full max-w-4xl transform overflow-hidden rounded-2xl bg-white text-left align-middle shadow-xl transition-all p-16">

                                <DialogTitle
                                    as="h3"
                                    className="font-black text-4xl  my-5"
                                >Eliminar Proyecto </DialogTitle>

                                <p className="text-xl font-bold">Confirma la eliminación del proyecto {''}
                                    <span className="text-fuchsia-600">colocando tu contraseña</span>
                                </p>

                                <form
                                    className="mt-10 space-y-5"
                                    onSubmit={handleSubmit(handleForm)}
                                    noValidate
                                >

                                    <div className="flex flex-col gap-3">
                                        <label
                                            className="font-normal text-2xl"
                                            htmlFor="password"
                                        >Contraseña</label>
                                        <div className=' relative'>
                                            <input
                                                id="password"
                                                type={showPassword ? "text" : 'password'}
                                                placeholder="Contraseña Inicio de Sesión"
                                                className="w-full p-3  border-gray-300 border"
                                                {...register("password", {
                                                    required: "El password es obligatorio",
                                                })}
                                            />
                                            <EyeIcon
                                                className="w-5 h-5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                                                onClick={() => setShowPassword(!showPassword)}
                                            />
                                        </div>

                                        {errors.password && (
                                            <ErrorMessage>{errors.password.message}</ErrorMessage>
                                        )}
                                    </div>

                                    <input
                                        type="submit"
                                        className=" bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-3  text-white font-black  text-xl cursor-pointer"
                                        value='Eliminar Proyecto'
                                    />
                                </form>
                            </DialogPanel>
                        </TransitionChild>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );
}