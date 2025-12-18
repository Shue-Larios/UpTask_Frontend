
import { NewPasswordForm } from "@/components/auth/NewPasswordForm";
import NewPasswordToken from "@/components/auth/NewPasswordToken";
import type { confirmToken } from "@/types/index";
import { useState } from "react";


export const NewPasswordView = () => { 
    // el token lo ponemos aca porque lo ocupamos en los dos componentes de abajo que los pasamos por props pero que solo cambian en el newPasswordToken
    const [token, setToken] = useState<confirmToken['token']>("")
    const [isValidToken, setIsValidToken] = useState(false)

    return (
        <>
            <h1 className="text-5xl font-black text-white">Reestablecer contraseña</h1>
            <p className="text-2xl font-light text-white mt-5">
                ingresa el codigo que recibistes  {''}
                <span className=" text-fuchsia-500 font-bold">por Email</span>
            </p>
            {/* si el token no es valido para mostrar primero la pantalla del newPasswordToken */}
            {!isValidToken
                ? <NewPasswordToken token={token} setToken={setToken} setIsValidToken={setIsValidToken} />
                : <NewPasswordForm token={token} />
            }


        </>
    )
}


