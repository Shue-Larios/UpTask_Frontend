import { ProfileForm } from "@/components/profile/ProfileForm"
import { useAuth } from "@/hooks/useAuth"



export const ProfileView = () => {

    const { data, isLoading } = useAuth()
    // solo para mostrar algo por cualquier cosa
    if (isLoading) return 'Cargando...'


    if (data) return <ProfileForm data={data} />
}
