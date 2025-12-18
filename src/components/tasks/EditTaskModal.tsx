import type { Task, TaskFormData } from "@/types/index"
import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from "@headlessui/react"
import { useForm } from "react-hook-form"
import { useNavigate, useParams } from "react-router-dom"
import { Fragment } from "react"
import { TaskForm } from "./TaskForm"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateTask } from "@/api/TaskAPI"
import { toast } from "react-toastify"


type EditTaskModalProps = {
  data: Task,
  taskId: Task['_id']
}

export const EditTaskModal = ({ data, taskId }: EditTaskModalProps) => {

  /** Obtener projecId */
  const params = useParams()
  // con el ! le digo que nunca va hacer undefined por eso lo hago asi y no lo "destructuro"
  const projectId = params.projectId!


  const navigate = useNavigate()

  const { register, handleSubmit, reset, formState: { errors } } = useForm<TaskFormData>({
    defaultValues: {
      // en el taype fromData solo ocuopamos el name y description
      name: data.name,
      description: data.description
    }
  })

  const queryClient = useQueryClient()


  const { mutate } = useMutation({
    // para llamar la funcion de actualizar que esta en TaskAPI
    mutationFn: updateTask,
    onError: (error) => {
      toast.error(error.message)
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        // este queryKey tiene que ser el mismo que cuando obtengo las tareas xk asi hago que vuelva hacer esa misma peticion a la api
        queryKey: ['project', projectId]
      })
       queryClient.invalidateQueries({
        // este queryKey tiene que ser el mismo que cuando obtengo las tareas xk asi hago que vuelva hacer esa misma peticion a la api
        queryKey: ['task', taskId]
      })
      toast.success(data)
      // resetea el formulario
      reset()
      // cierra el modal 
      navigate(location.pathname, { replace: true })
    }
  })


  //formData Se genera automáticamente por React Hook Form cuando se ejecuta el handleSubmit(onSubmit)
  // que esto es ya cuando le doy enviar a los datos del formulario NO antes
  const handleEditTask = (formData: TaskFormData) => {
    const data = { projectId, taskId, formData }
    // mandamos data que es donde van todos los datos
    mutate(data)
  }

  return (
    <Transition appear show={true} as={Fragment}>
      {/* location.pathname para estar en la url base y { replace: true } para eliminar lo que yo agrege a la url*/}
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
                  Editar Tarea
                </DialogTitle>

                <p className="text-xl font-bold">Realiza cambios a una tarea en {''}
                  <span className="text-fuchsia-600">este formulario</span>
                </p>

                <form
                  className="mt-10 space-y-3"
                  onSubmit={handleSubmit(handleEditTask)}
                  noValidate
                >

                  {/* para renderizar el fomrulario */}
                  <TaskForm
                    register={register}
                    errors={errors}
                  />

                  <input
                    type="submit"
                    className=" bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-3  text-white font-black  text-xl cursor-pointer"
                    value='Guardar Cambios'
                  />
                </form>
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}

