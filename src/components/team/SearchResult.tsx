import { addUserToProject } from "@/api/TeamAPI";
import type { teamMemberType } from "@/types/index";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

type SearchResultProps = {
    user: teamMemberType
    reset: () => void
}


export const SearchResult = ({ user, reset }: SearchResultProps) => {

    
    const navigate = useNavigate()
    
    const param = useParams()
    const projectId = param.projectId!
    
    const queryClient = useQueryClient()

    const { mutate } = useMutation({
        mutationFn: addUserToProject,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (data) => {
            // muestra el toast cuando se agrega un colaborador
            toast.success(data)
            // mandamos a llamar la funcion que reinicia formulario y mutation que viene por props de AddMemberForm
            reset()
            // para quitarle lo que agregamos a la url y asi se cierra el modal de agregar colaborador
            navigate(location.pathname, { replace: true })
            // invalidamos el query para refrescar los datos
            queryClient.invalidateQueries({
                queryKey: ['projectTeam', projectId],
            })
        }
    })

    const handleAddUserToProject = () => {
        const data = {
            projectId,
            id: user._id
        }
        mutate(data)
    }


    return (
        <>
            <p className="mt-10 text-center font-bold">Resultado:</p>
            <div className="flex justify-between items-center" >
                <p> {user.name} </p>
                <button className="text-purple-600 hover:bg-purple-100 px-10 py-3 font-bold cursor-pointer"
                    onClick={handleAddUserToProject}
                >Agregar al Proyecto</button>
            </div>
        </>
    )
}
