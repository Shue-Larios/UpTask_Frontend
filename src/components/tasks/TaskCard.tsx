import { Fragment } from 'react'
import type {  TaskProjectType } from "@/types/index"
import { Menu, MenuButton, MenuItem, MenuItems, Transition } from "@headlessui/react"
import { EllipsisVerticalIcon } from "@heroicons/react/20/solid"
import { useNavigate, useParams } from 'react-router-dom'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import { deleteTask } from '@/api/TaskAPI'
// es lo que vamos arrastrar del dndkit
import { useDraggable } from "@dnd-kit/core"

type TaskCardProps = {
    task: TaskProjectType
    canEdit: boolean
}

export const TaskCard = ({ task, canEdit }: TaskCardProps) => {
    // es lo que vamos arrastrar del dndkit
    // estos 4 son obligatorios extraerlos
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        // esto siempre ocupa el id que es como una key
        id: task._id
    })

    const navigate = useNavigate()
    const params = useParams()
    const projectId = params.projectId!

    const queryClient = useQueryClient()

    const { mutate } = useMutation({
        mutationFn: deleteTask,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                // este queryKey tiene que ser el mismo que cuando obtengo las tareas xk asi hago que vuelva hacer esa misma peticion a la api
                queryKey: ['project', projectId]
            })
            toast.success(data)
        }
    })

    const style = transform ? {
        // aca hay que pasarle cierto codigo de css al estilo JS
        // translateX que permite mover de izquierda a derecha
        // translateY que permite mover de arriba a abajo
        // translate3D  que permite mover en todas las direcciones como abajo la ultima es fondo y como no hay le pongo cero
        transform: `translate3D(${transform.x}px,${transform.y}px, 0)`,
        // padding: "1.25rem",
        // backgroundColor: '#FFF',
        // width: "300px",
        // display: "flex",
        // borderWith: "1px",
        // borderColor: "rgb(203 213 225 / var(--tw-border-opacity))"

    } : undefined

    return (
        <li
            // estos tres son atributos del dndkit ponemos esto aca para que nos permita usar los botones que hay dentro
            ref={setNodeRef}
            style={style}
            className=" p-5 bg-white border border-slate-300 flex justify-between gap-3">
            <div
                // // estos tres son atributos del dndkit
                {...listeners}
                {...attributes}
                className=" min-w-0 flex flex-col gap-y-4 cursor-move w-full">
                <p
                    className=" text-xl font-bold text-slate-600 text-left  "
                >{task.name} </p>
                <p className="text-slate-500">{task.description}</p>
            </div>
            {/* menu de acciones */}
            <div className="flex shrink-0  gap-x-6 ">
                <Menu as="div" className="relative flex-none">
                    <MenuButton className="-m-2.5 block p-2.5 text-gray-500 hover:text-gray-900 cursor-pointer">
                        <span className="sr-only">opciones</span>
                        <EllipsisVerticalIcon className="h-9 w-9" aria-hidden="true" />
                    </MenuButton>
                    <Transition as={Fragment} enter="transition ease-out duration-100" enterFrom="transform opacity-0 scale-95"
                        enterTo="transform opacity-100 scale-100" leave="transition ease-in duration-75"
                        leaveFrom="transform opacity-100 scale-100" leaveTo="transform opacity-0 scale-95">
                        <MenuItems
                            className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-900/5 focus:outline-none ">
                            <MenuItem>
                                <button type='button' className='cursor-pointer block px-3 py-1 text-sm leading-6 text-gray-900'
                                    onClick={() => { navigate(location.pathname + `?viewTask=${task._id}`) }}
                                >
                                    Ver Tarea
                                </button>
                            </MenuItem>

                            {canEdit && (
                                <>
                                    <MenuItem>
                                        <button type='button' className='cursor-pointer block px-3 py-1 text-sm leading-6 text-gray-900'
                                            // para agregarle key con dato a la url por mi cuenta
                                            onClick={() => { navigate(location.pathname + `?editTask=${task._id}`) }}
                                        >
                                            Editar Tarea
                                        </button>
                                    </MenuItem>

                                    <MenuItem>
                                        <button type='button' className='cursor-pointer block px-3 py-1 text-sm leading-6 text-red-500'
                                            // projectId pasa la key y el valor con el mismo nombre
                                            // taskId: task._id xk estan en diferentes nombres los ponemos asi
                                            onClick={() => mutate({ projectId, taskId: task._id })}>
                                            Eliminar Tarea
                                        </button>
                                    </MenuItem>
                                </>
                            )

                            }



                        </MenuItems>
                    </Transition>
                </Menu>
            </div>
        </li>
    )
}



