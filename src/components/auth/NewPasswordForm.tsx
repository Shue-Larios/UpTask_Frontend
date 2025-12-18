import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { ErrorMessage } from "../ErrorMessage";
import type { confirmToken, NewPasswordFormType } from "@/types/index";
import { useMutation } from "@tanstack/react-query";
import { updatePasswordWithToken } from "@/api/AuthAPI";
import { toast } from "react-toastify";
import { useState } from "react";


type NewPasswordFormProps = {
    token: confirmToken['token']
}

export const NewPasswordForm = ({ token }: NewPasswordFormProps) => {

    const [showPassword, setShowPassword] = useState(false)

    const navigate = useNavigate()
    const initialValues: NewPasswordFormType = {
        password: '',
        password_confirmation: '',
    }
    const { register, handleSubmit, watch, reset, formState: { errors } } = useForm({ defaultValues: initialValues });

    const { mutate } = useMutation({
        mutationFn: updatePasswordWithToken,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (data) => {
            toast.success(data)
            navigate('/auth/login')
            reset()
        }
    })

    const handleNewPassword = (formData: NewPasswordFormType) => {
        const data = {
            formData,
            token
        }
        mutate(data)
    }

    const password = watch('password');


    return (
        <>
            <form
                onSubmit={handleSubmit(handleNewPassword)}
                className="space-y-8 p-10  bg-white mt-10"
                noValidate
            >

                <div className="flex flex-col gap-5">
                    <label
                        className="font-normal text-2xl"
                    >Contraseña</label>
                    <input
                        type={showPassword ? "text" : 'password'}
                        placeholder="Contraseña de Registro"
                        className="w-full p-3  border-gray-300 border"
                        {...register("password", {
                            required: "El Contraseña es obligatorio",
                            minLength: {
                                value: 8,
                                message: 'El Contraseña debe ser mínimo de 8 caracteres'
                            }
                        })}
                    />
                    {errors.password && (
                        <ErrorMessage>{errors.password.message}</ErrorMessage>
                    )}
                </div>

                <div className="flex flex-col gap-5">
                    <label
                        className="font-normal text-2xl"
                    >Repetir Password</label>
                    <input
                        id="password_confirmation"
                        type={showPassword ? "text" : 'password'}
                        placeholder="Repite Contraseña de Registro"
                        className="w-full p-3  border-gray-300 border"
                        {...register("password_confirmation", {
                            required: "Repetir Contraseña es obligatorio",
                            validate: value => value === password || 'Los Contraseña no son iguales'
                        })}
                    />
                    {errors.password_confirmation && (
                        <ErrorMessage>{errors.password_confirmation.message}</ErrorMessage>
                    )}
                </div>

                <div className="flex gap-2 items-center ">
                    <input type="checkbox" name="show" id=""
                        onChange={(e) => setShowPassword(e.target.checked)}
                    />
                    <p>Mostrar Contraseña</p>
                </div>
                <input
                    type="submit"
                    value='Establecer Password'
                    className="bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-3  text-white font-black  text-xl cursor-pointer"
                />
            </form>
        </>
    )
}





