import { getProjectById } from "@/api/ProjectAPI"
import { EditProjectForm } from "@/components/projects/EditProjectForm"
import { useQuery } from "@tanstack/react-query"
import { Navigate, useParams } from "react-router-dom"


export const EditProjectView = () => {

    // para leer los parametros de la url
    const params = useParams()
    // le pongo al final ! por que asi le digo que siempre va a existir ese valor y que sera el tipo de dato que marca
    const projectId = params.projectId!


    const { data, isLoading, isError } = useQuery({
        // es como la llave de cada query y tienen que ser unicas en este caso le pongo otro parametro para que query detecte que son valores distintos
        queryKey: ['editProject', projectId],
        // cuando tengo una funcion que ocupa datos tengo que devolver un callback
        // projectId es el que estoy sacando de la url
        queryFn: () => getProjectById(projectId),
        // lo que hace es hacer la peticion min 3 veces en este caso lo ponemos false para que solo lo haga una ves
        retry: false
    })
    // mientras el useQuery Carga
    if (isLoading) return 'Cargando...'
    // si usQuery manda error
    if (isError) return <Navigate to='/404' />
    // si tenemos datos mostramos el componente del formulario
    if (data) return <EditProjectForm data={data} projectId={projectId} />
}
