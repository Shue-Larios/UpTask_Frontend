import { autenticateUser } from "@/api/AuthAPI"
import { ErrorMessage } from "@/components/ErrorMessage"
import type { UserLoginForm } from "@/types/index"
import { EyeIcon } from "@heroicons/react/20/solid"
import { useMutation } from "@tanstack/react-query"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "react-toastify"



export const LoginView = () => {

  const [showPassword, setShowPassword] = useState(false)

  const navigate = useNavigate()


  const initialValues: UserLoginForm = {
    email: '',
    password: '',
  }
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: initialValues })

  const { mutate } = useMutation({
    mutationFn: autenticateUser,
    onError: (error) => {
      toast.error(error.message)
    },
    onSuccess: () => {
      navigate('/')
    }
  })


  const handleLogin = (formData: UserLoginForm) => {
    mutate(formData);

  }


  return (
    <>
      <h1 className="text-5xl font-black text-white">Iniciar Sesion</h1>
      <p className="text-2xl font-light text-white mt-5">
        Comienza a planear tus proyectos {''}
        <span className=" text-fuchsia-500 font-bold">iniciando sesion en este formulario</span>
      </p>
      <form
        onSubmit={handleSubmit(handleLogin)}
        className="space-y-8 p-10 bg-white rounded-4xl mt-10"
        noValidate
      >
        <div className="flex flex-col gap-5">
          <label
            className="font-normal text-2xl"
          >Correo</label>

          <input
            id="email"
            type="email"
            placeholder="Correo de Registro"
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

        <div className="flex flex-col gap-5">
          <label
            className="font-normal text-2xl"
          >Contraseña</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Contraseña de Registro"
              className="w-full p-3  border-gray-300 border"
              {...register("password", {
                required: "El Password es obligatorio",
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
          value='Iniciar Sesión'
          className="bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-3  text-white font-black  text-xl rounded-lg cursor-pointer"
        />
      </form>

      {/* navegacion hacia el registro */}
      <nav className="mt-10 flex flex-col space-y-4">
        <Link className="text-center text-gray-300 font-normal" to='/auth/register'>¿No tienes cuenta? Crea una </Link>
        <Link className="text-center text-gray-300 font-normal" to='/auth/forgot-password'>¿Olvidaste tu contraseña? Reestablecer </Link>
      </nav>

    </>
  )

}




