import type { Project,  TaskProjectType,  TaskStatus } from "@/types/index"
import { TaskCard } from "./TaskCard"
import { statusTranslations } from "@/locales/es"
import { DropTask } from "./DropTask"
import { DndContext, type DragEndEvent } from '@dnd-kit/core'
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateStatus } from "@/api/TaskAPI"
import { toast } from "react-toastify"
import { useParams } from "react-router-dom"
type TaskListProps = {
    tasks: TaskProjectType[]
    canEdit: boolean
}

// type para los Group
type GroupedTasks = {
    // para quitar los never
    [key: string]: TaskProjectType[]
}

// valores iniciales para errores del reduce
const initialStatusGroups: GroupedTasks = {
    pending: [],
    onHold: [],
    inProgress: [],
    underReview: [],
    completed: [],
}


// para poner colores por su nombre
const statusStyles: { [key: string]: string } = {
    pending: 'border-t-slate-400',
    onHold: 'border-t-red-400',
    inProgress: 'border-t-blue-400',
    underReview: 'border-t-amber-400',
    completed: 'border-t-emerald-400',
}

export const TaskList = ({ tasks, canEdit }: TaskListProps) => {
    // para obtener el parametro de la url
    const params = useParams()
    // ! para decirle que projectId siempre sera string
    const projectId = params.projectId!


    const queryClient = useQueryClient()

    const { mutate } = useMutation({
        mutationFn: updateStatus,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (data) => {
            toast.success(data)
            queryClient.invalidateQueries({
                // este queryKey tiene que ser el mismo que cuando obtengo las tareas xk asi hago que vuelva hacer esa misma peticion a la api
                queryKey: ['project', projectId]
            })
        }
    })

    // utiliza un reduce para ir generando los diferentes grupos dee tareas e irlas agrupando al estado que pertenece
    const groupedTasks = tasks.reduce((acc, task) => {
        let currentGroup = acc[task.status] ? [...acc[task.status]] : [];
        currentGroup = [...currentGroup, task]
        return { ...acc, [task.status]: currentGroup };
    }, initialStatusGroups);
    // se ejecutara cuando suelte el div en movimiento del dndkit
    // DragEndEvent es un type del dndkit
    const handleDragEnd = (e: DragEndEvent) => {
        const { over, active } = e
        // si estamos arastrando el elemento en un lugar valido
        if (over && over.id) {
            // para convertirlo en string
            const taskId = active.id.toString()
            const status = over.id as TaskStatus
            mutate({ projectId, taskId, status })
            // setQueryData permite agregar datos adicionales o actualizarlos para que no se espere a invalidar queries que puede hacer como una actualizacion manual
            queryClient.setQueryData(['project', projectId], (prevData: Project) => {
                // actualizar la tarea manualmente
                const updatesTasks = prevData.tasks.map((task) => {
                    // si la que estamos iterando es igual al id de la tarea
                    if (task._id === taskId) {
                        return {
                            // sacamos una copia de la tarea
                            ...task,
                            // y le pasamos el nuevo status
                            status
                        }
                    }
                    // caso contrario retornamos las tareas como estamos
                    return task
                })
                // este return coloca la informacion en el principio de setQueryData para setearlo
                return {
                    ...prevData,
                    // actualizamos tasks con la informacion nueva de updatesTasks
                    tasks: updatesTasks
                }
            })
        }
    }

    return (
        <>
            <h2 className="text-5xl font-black my-10">Tareas</h2>

            {tasks.length === 0
                ? <div className="p-5 bg-white border border-slate-300 flex flex-col items-center justify-center text-center gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-slate-500 text-sm">No hay tareas disponibles</p>
                </div>

                : <div className='flex gap-5 overflow-x-scroll 2xl:overflow-auto pb-32'>
                    {/* el context del dndkit y lo que quiero que pase cuando finalice */}
                    <DndContext onDragEnd={handleDragEnd}>
                        {/* scanado solo status y tasks del map */}
                        {Object.entries(groupedTasks).map(([status, tasks]) => (
                            <div key={status} className='min-w-[300px] 2xl:min-w-0 2xl:w-1/5'>

                                {/* para mostrar las categorias de las tareas */}
                                {/* status le pasa el nombre en ingles y en base a eso le pongo colores arriba */}
                                {/* status le pasa valores en ingles y los traduciomos y se muestran */}
                                <h3 className={`capitalize text-xl font-light border border-slate-300 bg-white p-3 border-t-8 ${statusStyles[status]} `}>{statusTranslations[status]}</h3>


                                {/* donde vamos arrastras los elementro con dndkit */}
                                <DropTask status={status} />
                                <ul className='mt-5 space-y-5'>
                                    {tasks.length === 0 ? (
                                        <li className="text-gray-500 text-center pt-3">No Hay tareas</li>
                                    ) : (
                                        tasks.map(task => <TaskCard key={task._id} task={task} canEdit={canEdit} />)
                                    )}
                                </ul>
                            </div>
                        ))}
                    </DndContext>
                </div>
            }


        </>
    )
}
