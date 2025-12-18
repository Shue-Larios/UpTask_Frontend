import { Fragment } from 'react';
import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from '@headlessui/react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { TaskForm } from './TaskForm';
import { useForm } from 'react-hook-form';
import type { TaskFormData } from '@/types/index';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createTask } from '@/api/TaskAPI';
import { toast } from 'react-toastify';


export default function AddTaskModal() {



    const navigate = useNavigate()

    /** Leer si Modal existe */
    // permite leer datos desde la URL
    const location = useLocation()

    // URLSearchParams es un constructor para buscar datos dentro de la url y le pasamos lo que buscamos
    const queryParams = new URLSearchParams(location.search)
    // para obtener si es true o null el dato que agrege a la url en boton de agregar tarea en ProjectDetailsView
    const modalTask = queryParams.get('newTask')
    // como modalTask devuelve true o null hago show para que devulva true o false
    const show = modalTask ? true : false

    /** Obtener projecId */
    const params = useParams()
    // con el ! le digo que nunca va hacer undefined por eso lo hago asi y no lo "destructuro"
    const projectId = params.projectId!


    const initialValues: TaskFormData = {
        name: "",
        description: ""
    }

    // dentro de formState estan los errores
    const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: initialValues })
    // para invalidar los queriess
    const queryClient = useQueryClient()

    const { mutate } = useMutation({
        mutationFn: createTask,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                // este queryKey tiene que ser el mismo que cuando hago el useQuery xk asi hago que vuelva hacer esa misma peticion a la api
            //    Nota: Se pasa projectId en el queryKey para que cada proyecto tenga su propia caché y React Query sepa exactamente qué consulta invalidar o refetchear cuando cambian sus datos. Así evitás refrescar todos los proyectos cuando solo uno se actualiza.
                queryKey: ['project', projectId]
            })
            toast.success(data)
            // resetea el formulario
            reset()
            // cierra el modal 
            navigate(location.pathname, { replace: true })
        }
    })

    const handleCreateTask = (formData: TaskFormData) => {
        //   para pasar los dos datos que necesito en uno solo por que las mutaciones solo agarran un variable
        const data = {
            formData,
            projectId
        }
        // paso la informcaion para la mutacion
        mutate(data);

    }

    return (
        <>
            <Transition appear show={show} as={Fragment}>
                {/* navigate(location.pathname, { replace: true }) asi le digo que location.pathname se quede en la misma url, replace que reemplace el dato que le agrege a la url */}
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
                                    <DialogTitle
                                        as="h3"
                                        className="font-black text-4xl  my-5"
                                    >
                                        Nueva Tarea
                                    </DialogTitle>

                                    <p className="text-xl font-bold">Llena el formulario y crea  {''}
                                        <span className="text-fuchsia-600">una tarea</span>
                                    </p>


                                    <form action=""
                                        onSubmit={handleSubmit(handleCreateTask)}
                                        className='mt-10 space-y-3'
                                        // para evitar la validacion de html5 y hacerla con react from
                                        noValidate>
                                        <TaskForm
                                            register={register}
                                            errors={errors}
                                        />

                                        <input type="submit" value="Guardar Tarea" className=" bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-3 uppercase font-bold cursor-pointer transition-colors" />

                                    </form>

                                </DialogPanel>
                            </TransitionChild>
                        </div>
                    </div>
                </Dialog>
            </Transition >
        </>
    )
}