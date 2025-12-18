import { changePassword } from "@/api/ProfileAPI";
import { ErrorMessage } from "@/components/ErrorMessage"
import type { UpdateCurrentUserPasswordFormType } from "@/types/index";
import { EyeIcon } from "@heroicons/react/20/solid";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";



export const ChangePasswordView = () => {

  const [showPassword, setShowPassword] = useState(false);
  const [showRepetPassword, setShowRepetPassword] = useState(false);

  console.log(showPassword);


  const initialValues: UpdateCurrentUserPasswordFormType = {
    current_password: '',
    password: '',
    password_confirmation: ''
  }

  const { register, handleSubmit, watch, formState: { errors } } = useForm({ defaultValues: initialValues })
  // watch solo revisa que las dos contraseñas sean iguales
  const password = watch('password');

  const { mutate } = useMutation({
    mutationFn: changePassword,
    onError: (error) => {
      toast.error(error.message)
    },
    onSuccess: (data) => {
      toast.success(data)
    }
  })

  const handleChangePassword = (formData: UpdateCurrentUserPasswordFormType) => mutate(formData)


  return (
    <>
      <div className="mx-auto max-w-3xl">

        <h1 className="text-5xl font-black ">Cambiar Contraseña</h1>
        <p className="text-2xl font-light text-gray-500 mt-5">Utiliza este formulario para cambiar tu Contraseña</p>

        <form
          onSubmit={handleSubmit(handleChangePassword)}
          className=" mt-14 space-y-5 bg-white shadow-lg p-10 rounded-lg"
          noValidate
        >
          <div className="mb-5 space-y-3">
            <label
              className="text-sm uppercase font-bold"
              htmlFor="current_password"
            >Contraseña Actual</label>
            <input
              id="current_password"
              type="password"
              placeholder="Password Actual"
              className="w-full p-3  border border-gray-200"
              {...register("current_password", {
                required: "El password actual es obligatorio",
              })}
            />
            {errors.current_password && (
              <ErrorMessage>{errors.current_password.message}</ErrorMessage>
            )}
          </div>

          <div className="mb-5 space-y-3">
            <label
              className="text-sm uppercase font-bold"
              htmlFor="password"
            >Nueva Contraseña
            </label>

            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : 'password'}
                placeholder="Nuevo Password"
                className="w-full p-3 pr-10 border border-gray-200 rounded"
                {...register("password", {
                  required: "El Nuevo Password es obligatorio",
                  minLength: {
                    value: 8,
                    message: 'El Password debe ser mínimo de 8 caracteres'
                  }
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
          <div className="mb-5 space-y-3">
            <label
              htmlFor="password_confirmation"
              className="text-sm uppercase font-bold"
            >Repetir Contraseña</label>
            <div className="relative">
              <input
                id="password_confirmation"
                 type={showRepetPassword ? "text" : 'password'}
                placeholder="Repetir Password"
                className="w-full p-3  border border-gray-200"
                {...register("password_confirmation", {
                  required: "Este campo es obligatorio",
                  validate: value => value === password || 'Los Passwords no son iguales'
                })}
              />
              <EyeIcon
                className="w-5 h-5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                onClick={() => setShowRepetPassword(!showRepetPassword)}
              />
            </div>

            {errors.password_confirmation && (
              <ErrorMessage>{errors.password_confirmation.message}</ErrorMessage>
            )}
          </div>

          <input
            type="submit"
            value='Cambiar Password'
            className="bg-fuchsia-600 w-full p-3 text-white uppercase font-bold hover:bg-fuchsia-700 cursor-pointer transition-colors"
          />
        </form>
      </div>
    </>
  )
}


