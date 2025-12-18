import { Link, Navigate, Outlet } from "react-router-dom"
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { Logo } from "@/components/Logo"
import NavMenu from "@/components/NavMenu"
import { useAuth } from "@/hooks/useAuth"
import { Loading } from "@/components/Loading"
 


export const AppLayout = () => {
    // extraemos los datos que mandamos desde el hooks useAuth donde viene informacion del usuario autenticado
    const { data, isError, isLoading } = useAuth()

    // si esta como cargando
    if (isLoading) return <Loading />
    // si ya finalizao de cargar y si hay un error(que no hay nadie autenticado)
    if (isError) {
        //  como no hay nadie autenticado lo mandamos al login
        return <Navigate to={'/auth/login'} />
    }
    // si data tiene informacion correcta
    if (data) return (
        <>
            {/* para no crear otro componente ponemos el header*/}
            <header className=" bg-gray-800 py-5">
                <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row justify-between items-center">
                    <div className="w-64">
                        <Link to={'/'}>
                         
                            <Logo />
                        </Link>
                    </div>
               
                    <div>
                        <NavMenu name={data.name} />
                    </div>
                </div>
            </header>
            <section className="max-w-screen-2xl mx-auto mt-10 p-5">
                {/* para poder visualizar los hijos del layout esto es de react-router-dom */}
                <Outlet />
            </section>

            <footer className="py-5 ">
                <p className="text-center">Todos los derechos reservados {""}
                    {new Date().getFullYear()}
                </p>
            </footer>

            {/* para que se puedan ver las notificaciones del toast */}
            <ToastContainer
                pauseOnHover={false}
                pauseOnFocusLoss={false}
            />
        </>
    )
}
