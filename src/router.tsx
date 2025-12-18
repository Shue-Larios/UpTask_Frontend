import { BrowserRouter, Routes, Route } from "react-router-dom"
import { DashboardView } from "@/views/DashboardView"
import { CreateProjectView } from "./views/projects/CreateProjectView"
import { AppLayout } from "@/layouts/AppLayout"
import { EditProjectView } from "./views/projects/EditProjectView"
import { ProjectDetailsView } from "./views/projects/ProjectDetailsView"
import { NotFoundPage } from "./views/404/NotFoundPage"
import { AuthLayout } from "./layouts/AuthLayout"
import { RegisterView } from "./views/auth/RegisterView"
import { LoginView } from "./views/auth/LoginView"
import { ConfirmAccountView } from "./views/auth/ConfirmAccountView"
import { RequestNewCodeView } from "./views/auth/RequestNewCodeView"
import { ForgotPasswordView } from "./views/auth/ForgotPasswordView"
import { NewPasswordView } from "./views/auth/NewPasswordView"
import { ProjectTeamView } from "./views/projects/ProjectTeamView"
import { ProfileView } from "./views/profile/ProfileView"
import { ChangePasswordView } from "./views/profile/ChangePasswordView"
import { ProfileLayout } from "./layouts/ProfileLayout"


export default function Router() {

    return (
        <BrowserRouter>
            {/* cada grupo dee rutas que son las que van a visitar los usuarios */}
            <Routes>
                {/* este route es nuestro layouts principal poner   <Outlet /> en el AppLayout para ver los hijos */}
                <Route element={<AppLayout />}>
                    {/* esta seria nuestra ruta principal por eso le ponemos index*/}
                    <Route path="/" element={<DashboardView />} index />
                    {/* para crear el proyecto */}
                    <Route path="/projects/create" element={<CreateProjectView />} />
                    {/* para ver el proyecto */}
                    <Route path="/projects/:projectId" element={<ProjectDetailsView />} />
                    {/* para editar el proyecto */}
                    <Route path="/projects/:projectId/edit" element={<EditProjectView />} />
                    {/* para agregar colaboradores a los proyectos */}
                    <Route path="/projects/:projectId/team" element={<ProjectTeamView />} />
                    {/* a esto se le conoce como un Layout anidado este tambien recibe el diseño del appLayout tambie y les das mas a los de abajo*/}
                    <Route element={<ProfileLayout />}>
                        {/* para el perfil de usuario va aca xk el usuario necesita estar autenticado */}
                        <Route path="/profile" element={<ProfileView />} />
                        {/* para el componente de cambiar contraseña desde el perfil */}
                        <Route path="/profile/password" element={<ChangePasswordView />} />
                    </Route>
                </Route>
                {/* grupo de rutas para el auth */}
                <Route element={<AuthLayout />}>
                    <Route path="/auth/login" element={<LoginView />} index />
                    <Route path="/auth/register" element={<RegisterView />} index />
                    <Route path="/auth/confirm-account" element={<ConfirmAccountView />} index />
                    <Route path="/auth/request-code" element={<RequestNewCodeView />} index />
                    <Route path="/auth/forgot-password" element={<ForgotPasswordView />} index />
                    <Route path="/auth/new-password" element={<NewPasswordView />} index />
                </Route>
                {/* las paginas asi es mejor tenerlas separadas por el tipo y uso de la app me gusta asi */}
                {/* <Route element={<AppLayout />}>
                    {/* mostrar la pagina de error 404 */}
                {/* <Route path="/404" element={<NotFoundPage />} /> */}
                {/* </Route>  */}

                {/* en el curso lo hacen asi sino existe la pagina */}
                <Route element={<AuthLayout />}>
                    <Route path="/404" element={<NotFoundPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}