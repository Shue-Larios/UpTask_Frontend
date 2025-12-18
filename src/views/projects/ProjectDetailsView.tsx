import { getFullProject } from "@/api/ProjectAPI"
import AddTaskModal from "@/components/tasks/AddTaskModal"
import { EditTaskData } from "@/components/tasks/EditTaskData"
import { TaskList } from "@/components/tasks/TaskList"
import TaskModalDetails from "@/components/tasks/TaskModalDetails"
import { useAuth } from "@/hooks/useAuth"
import { isManager } from "@/utils/policies"
import { useQuery } from "@tanstack/react-query"
import { useMemo } from "react"
import { Link, Navigate, useNavigate, useParams } from "react-router-dom"

export const ProjectDetailsView = () => {
  // tiene la informacion del usuario autenticado
  const { data: user, isLoading: authLoading } = useAuth()

  const navigate = useNavigate()

  // para leer los parametros de la url
  const params = useParams()
  // le pongo al final ! por que asi le digo que siempre va a existir ese valor y que sera el tipo de dato que marca
  const projectId = params.projectId!

  // usequery hace la peticion a la api y se trae los datos
  // este seria el princial y los queryClient hacen referencia a este y es asi como tengo que nombrar esos
  const { data, isLoading, isError } = useQuery({
    // es como la llave de cada query y tienen que ser unicas en este caso le pongo otro parametro para que query detecte que son valores distintos
    queryKey: ['project', projectId],
    // cuando tengo una funcion que ocupa datos tengo que devolver un callback
    // projectId es el que estoy sacando de la url
    queryFn: () => getFullProject(projectId),
    // lo que hace es hacer la peticion min 3 veces en este caso lo ponemos false para que solo lo haga una ves
    retry: false
  })
  // nos retorna true o false para ver si el usuario puede o no editar
  // llevan los ? xk pueden ser undefined en algun momento antes de cargar
  const canEdit = useMemo(() => data?.manager === user?._id, [data, user])

  // mientras el useQuery Carga
  if (isLoading && authLoading) return 'Cargando...'
  // si usQuery manda error
  if (isError) return <Navigate to='/404' />



  // para mostrar el contenido si hay algo en data estan los datos y en user
  if (data && user) return (
    <>
      <h1 className="text-5xl font-black">{data.projectName} </h1>
      <p className="text-2xl font-light text-gray-500 mt-5"> {data.description} </p>
      {/* isManager solo devuelve true o false */}
      {isManager(data.manager, user._id) && (
        <nav className="my-5 flex gap-3">
          <button
            type="button"
            className="bg-purple-400 hover:bg-purple-500 px-10 py-3 text-wwhite text-xl font-bold cursor-pointer transition-colors"
            // para agregar datos a mi url y location.pathname para decir que es la url mas lo que le agrego
            onClick={() => navigate(location.pathname + '?newTask=true')}
          >Agregar Tarea</button>
          {/* para el boton ded agregar colaborador */}
          {/* to={'team'} esto lo que hace es agregarlo el team a la url actual */}
          <Link
            className="bg-fuchsia-600 hover:bg-fuchsia-700 px-10 py-3 text-wwhite text-xl font-bold cursor-pointer transition-colors"
            to={'team'}>Colaboradores</Link>
        </nav>
      )}


      {/* para mostrar las tareas */}
      <TaskList
        tasks={data.tasks}
        canEdit={canEdit}
      />
      {/* para mostrar el modal de agregar tareas */}
      <AddTaskModal />
      {/* editar tareas */}
      <EditTaskData />
      {/* para ver las tareas */}
      <TaskModalDetails />
    </>
  )


}



