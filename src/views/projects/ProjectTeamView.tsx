import { getProjectTeam, removeUserFromProject } from "@/api/TeamAPI"
import { AddMemberModal } from "@/components/team/AddMemberModal"
import { Menu, MenuButton, MenuItem, MenuItems, Transition } from "@headlessui/react"
import { EllipsisVerticalIcon } from "@heroicons/react/20/solid"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { Link, Navigate, useNavigate, useParams } from "react-router-dom"
import { Fragment } from "react"
import { toast } from "react-toastify"

// alertifyjs ocupa esto y las importaciones de su css estan en el index.css
import alertify from 'alertifyjs';




export const ProjectTeamView = () => {



    const navigate = useNavigate()

    // para sacar el id que nos funciona para volver al proyecto
    const params = useParams()
    // se hace asi y no {} por que hay que especificar que el valor siempre va a estar coon el !
    const projectId = params.projectId!

    const { data, isLoading, isError } = useQuery({
        // projectId es el valor que se le da el el momneto por eso lleva eso sino seria el mismo valor para todos
        queryKey: ['projectTeam', projectId],
        // esta funcion ocupa el id dl proyecto
        queryFn: () => getProjectTeam(projectId),
        retry: false
    })

    // para invalidar los queries
    const queryClient = useQueryClient()

    // no importa si tenemos un useQuery tambien podemos usar un useMutation
    const { mutate } = useMutation({
        mutationFn: removeUserFromProject,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (data) => {
            // para mostrar el toast cuando se elimina correctamente un miembro
            toast.success(data);
            // toast.success(data)
            queryClient.invalidateQueries({
                // este queryKey tiene que ser el mismo que cuando hago el useQuery xk asi hago que vuelva hacer esa misma peticion a la api
                //    Nota: Se pasa projectId en el queryKey para que cada proyecto tenga su propia caché y React Query sepa exactamente qué consulta invalidar o refetchear cuando cambian sus datos. Así evitás refrescar todos los proyectos cuando solo uno se actualiza.
                queryKey: ['projectTeam', projectId],
            })
        }
    })

    const handleDelete = (userId: string) => {
        const dialog = alertify.confirm(`¿Deseas eliminar este usuario?`);
        dialog.setHeader("Confirmación"); // Cambia el título
        dialog.set('labels', { ok: 'Sí', cancel: 'No' }); // Botones personalizados
        dialog.set('closable', false); // Opcional: no cerrar haciendo click fuera

        dialog.set('onok', function () {
            // Lógica de eliminación
            const data = { projectId, userId };
            mutate(data);
          //  alertify.success('Usuario eliminado'); // Solo si confirma
        });

        // Sobrescribimos el cancel para que no haga nada
        dialog.set('oncancel', function () {
            // NO hacer nada, así no aparece ningún mensaje
        });
    };


    if (isLoading) return 'Cargando...'

    if (isError) return <Navigate to={'/404'} />

    if (data) return (
        <>

            <h1 className="text-5xl font-black">Administrar Equipo </h1>
            <p className="text-2xl font-light text-gray-500 mt-5"> Administra el equipo de trabajo para este proyecto </p>
            <nav className="my-5 flex gap-3">
                <button
                    type="button"
                    className="bg-purple-400 hover:bg-purple-500 px-10 py-3 text-wwhite text-xl font-bold cursor-pointer transition-colors"
                    // para agregar datos a mi url y location.pathname para decir que es la url mas lo que le agrego
                    onClick={() => navigate(location.pathname + '?addMember=true')}
                >Agregar Colaborador</button>
                {/* para el boton ded agregar colaborador */}
                {/* to={'team'} esto lo que hace es agregarlo el team a la url actual */}
                <Link
                    className="bg-fuchsia-600 hover:bg-fuchsia-700 px-10 py-3 text-wwhite text-xl font-bold cursor-pointer transition-colors"
                    to={`/projects/${projectId}`}>Volver al proyecto</Link>
            </nav>

            <h2 className="text-5xl font-black my-10">Miembros actuales</h2>
            {data.length ? (
                <ul role="list" className="divide-y divide-gray-100 border border-gray-100 mt-10 bg-white shadow-lg">
                    {data?.map((member) => (
                        <li key={member._id} className="flex justify-between gap-x-6 px-5 py-10">
                            <div className="flex min-w-0 gap-x-4">
                                <div className="min-w-0 flex-auto space-y-2">
                                    {/* para renderizar el nombre del colaborador */}
                                    <p className="text-2xl font-black text-gray-600">
                                        {member.name}
                                    </p>
                                    {/* para renderizar el email del colaborador */}
                                    <p className="text-sm text-gray-400">
                                        {member.email}
                                    </p>
                                </div>
                            </div>
                            <div className="flex shrink-0 items-center gap-x-6">
                                <Menu as="div" className="relative flex-none">
                                    <MenuButton className="-m-2.5 block p-2.5 text-gray-500 hover:text-gray-900">
                                        <span className="sr-only">opciones</span>
                                        <EllipsisVerticalIcon className="h-9 w-9 cursor-pointer" aria-hidden="true" />
                                    </MenuButton>
                                    <Transition
                                        as={Fragment}
                                        enter="transition ease-out duration-100"
                                        enterFrom="transform opacity-0 scale-95"
                                        enterTo="transform opacity-100 scale-100"
                                        leave="transition ease-in duration-75"
                                        leaveFrom="transform opacity-100 scale-100"
                                        leaveTo="transform opacity-0 scale-95"
                                    >
                                        <MenuItems className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-900/5 focus:outline-none">
                                            <MenuItem>
                                                <button
                                                    type='button'
                                                    className='block px-3 py-1 text-sm leading-6 text-red-500 cursor-pointer'
                                                    // onClick={() => mutate({ projectId, userId: member._id })}
                                                    onClick={() => handleDelete(member._id)}
                                                >
                                                    Eliminar del Proyecto
                                                </button>
                                            </MenuItem>
                                        </MenuItems>
                                    </Transition>
                                </Menu>
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className='text-center py-20'>No hay miembros en este equipo</p>
            )}


            {/* para mostrar el modal de agregar colaborador */}
            <AddMemberModal />
        </>
    )
}


