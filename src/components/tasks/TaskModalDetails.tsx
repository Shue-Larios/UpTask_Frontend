import { Fragment } from 'react';
import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from '@headlessui/react';
import { Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getTaskById, updateStatus } from '@/api/TaskAPI';
import { toast } from 'react-toastify';
import { formatDate } from '@/utils/utils';
import { statusTranslations } from '@/locales/es';
import type { TaskStatus } from '@/types/index';
import { NotesPanel } from '../notes/NotesPanel';


export default function TaskModalDetails() {
    // para obtener el parametro de la url
    const params = useParams()
    // ! para decirle que projectId siempre sera string
    const projectId = params.projectId!

    // para cerrar el modal
    const navigate = useNavigate()

    const location = useLocation()
    // para leer el key y dato completo que le pase a la url
    const queryParams = new URLSearchParams(location.search)
    // para obtener el dato del campo que le pido y que le agrege a la url
    const taskId = queryParams.get('viewTask')!

    //   para hacer dinamico el modal con los datos que le agrego a la url
    // si show tiene algo devuelve true sino false
    const show = taskId ? true : false

    // isError retorna true o false error retorna cualquier mensaje de la base de datos
    const { data, isError, error } = useQuery({
        // le pasamos taskId xk cada que le demos a ver tarea siempre va hacer un id diferente
        queryKey: ['task', taskId],
        queryFn: () => getTaskById({ projectId, taskId }),
        // en base a una condicion hace que la consulta (useQuery) se ejecute o no pero solo acepta true o false
        //!! se usa para convertir cualquier valor en un booleano (true o false) si tiene algo retorna true si va vacio retorna false
        // y lo hago con taskId para ver si tiene algo esa variable
        enabled: !!taskId,
        // para evitar que haga las 3 render de React Router
        retry: false
    })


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
            queryClient.invalidateQueries({
                // aca tambien hacemos el de tarea xk quedaba con el cache anterior la ultima actualizacion y no la actual
                queryKey: ['task', taskId],
            })
            // cierra el modal 
            // navigate(location.pathname, { replace: true })
        }
    })

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        // el as es su type para status
        const status = e.target.value as TaskStatus
        const data = {
            projectId,
            taskId,
            status
        }
        mutate(data);
    }



    if (isError) {
        //    con { toastId: 'error' } evito el doble render de react por que  sabe que ya hay un error con la key entonces evita el segundo render y solo muestra un mansaje 
        toast.error(error.message, { toastId: 'error' })
        // sino encuentra la tares cerramos el modal
        // Navigate permite llevar de forma programada al usuario a la pagina que se le dice
        // y como projectId no cuentra nada si cambian la url cierre el modal
        return <Navigate to={`/projects/${projectId}`} />
    }



    if (data) return (
        <>
            <Transition appear show={show} as={Fragment}>
                <Dialog as="div" className="relative z-10" onClose={() => navigate(location.pathname, { replace: true })}>
                    <TransitionChild
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-black/60" />
                    </TransitionChild>

                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center p-4 text-center">
                            <TransitionChild
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <DialogPanel className="w-full max-w-4xl transform overflow-hidden rounded-2xl bg-white text-left align-middle shadow-xl transition-all p-16">
                                    <p className='text-sm text-slate-400'>Agregada el: {formatDate(data.createdAt)} </p>
                                    <p className='text-sm text-slate-400'>Última actualización: {formatDate(data.updatedAt)} </p>
                                    <DialogTitle
                                        as="h3"
                                        className="font-black text-4xl text-slate-600 my-5"
                                    >{data.name}
                                    </DialogTitle>
                                    <p className='text-lg text-slate-500 mb-2'>Descripción: {data.description} </p>

                                    {data.completedBy.length !== 0 && (
                                        <>
                                            <p className='font-bold text-2xl text-slate-600 my-5'>Historial de cambios</p>
                                            <ul className=' list-decimal'>
                                                {data.completedBy.map((activityLog) => (
                                                    <li key={activityLog._id} >
                                                        {/* statusTranslations es el archivo de traduccion que espera un arreglo*/}
                                                        <span className='font-bold text-slate-600'>{statusTranslations[activityLog.status]} por: {' '} </span>
                                                        {activityLog.user.name}
                                                    </li>
                                                ))}
                                            </ul>
                                        </>
                                    )}
                                    <div className='my-5 space-y-3'>
                                        <label className='font-bold'>Estado Actual:
                                            <select name="" id=""
                                                className='w-full p-3 bg-white border border-gray-300 cursor-pointer'
                                                defaultValue={data.status}
                                                onChange={handleChange}
                                            >
                                                {/* generar opciones con objetos */}
                                                {/* con key le digo que quiero las llaves y value los valores de ese objeto */}
                                                {Object.entries(statusTranslations).map(([key, value]) => (
                                                    // como solo quiero mostrar los valores solo es value
                                                    // en value mando key por que son los valores que espera mi backend que son los de ingles
                                                    <option value={key} key={key} >{value} </option>
                                                ))}
                                            </select>
                                        </label>
                                    </div>
                                    {/* para solo pasarle las notas y no toda la data */}
                                    <NotesPanel notes={data.notes} />
                                </DialogPanel>
                            </TransitionChild>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    )
}