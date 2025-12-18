import { getTaskById } from "@/api/TaskAPI"
import { useQuery } from "@tanstack/react-query"
import { Navigate, useLocation, useParams } from "react-router-dom"
import { EditTaskModal } from "./EditTaskModal"


export const EditTaskData = () => {

    const params = useParams()
    const projectId = params.projectId!


    const location = useLocation()

    // para leer el dato exacto que agrege yo a la url
    const queryParams = new URLSearchParams(location.search)
    // para obtener solo el dato que necesito con ! le digo que no va hacer null
    const taskId = queryParams.get('editTask')!

    const { data, isError } = useQuery({
        queryKey: ['task', taskId],
        // cuando toma parametros lo hacemos con un callback
        queryFn: () => getTaskById({
            projectId,
            taskId
        }),
        // en base a una condicion hace que la consulta se ejecute(useQuery) o no pero solo acepta true o false
        //!! se usa para convertir cualquier valor en un booleano (true o false) si tiene algo retorna true si va vacio retorna false
        // y lo hago con taskId para ver si tiene algo esa variable
        enabled: !!taskId,
        // para evitar que cargue la pagina 3 veces que es el default
        retry: false
    })
    // si usequery nos manda un error (se dispara este error si se abre el modal y cambia el id de la tarea por uno que no existe )
    if (isError) return <Navigate to={'/404'} />

    // si data tiene algo mostramos el modal para editar tarea
    if (data) return <EditTaskModal data={data} taskId={taskId} />

}
