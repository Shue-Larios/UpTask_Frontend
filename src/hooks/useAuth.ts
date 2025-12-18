import { getUser } from "@/api/AuthAPI";
import { useQuery } from "@tanstack/react-query";


// costom hooks para disparar la funcion que obtiene el usuario autenticado
// como esa funcion se puede usar en varios lugares hacemos el hooks
export const useAuth = () => {
    const { data, isError, isLoading } = useQuery({
        queryKey: ['user'],
        // dispara la funcion
        queryFn: getUser,
        retry: false,
        // no refrescar cuando se cambia ve ventana en el navegador
        refetchOnWindowFocus: false
    })
    return { data, isError, isLoading }
}