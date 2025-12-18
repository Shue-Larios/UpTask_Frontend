import { z } from "zod"

/**   Auth & User  */
const authSchema = z.object({
    name: z.string(),
    email: z.email(),
    // este funciona para el momento de actualizar la contraseña desde el perfil del usuario
    current_password: z.string(),
    password: z.string(),
    password_confirmation: z.string(),
    token: z.string()
})

// estos son los type 
// Darle tipado a props o variables
export type Auth = z.infer<typeof authSchema>

// para no crear otro archivo
// pick para selecionar los campos que quiero dentro lo primero es el type y segundo los campos
export type UserLoginForm = Pick<Auth, 'email' | 'password'>

export type UserRegistrationForm = Pick<Auth, 'name' | 'email' | 'password' | 'password_confirmation'>
// estos dos son iguales pero los hacemos separados solo para que sean descriptivos en lo que hacen 
export type RequestConfirmationCodeForm = Pick<Auth, 'email'>
export type ForgotPasswordForm = Pick<Auth, 'email'>
// siempre nombrar estos con el Type al final por que se puede dar un conflicto de nombres
export type NewPasswordFormType = Pick<Auth, 'password' | 'password_confirmation'>
// este type es para el momento de actualizar la contraseña desde el perfil del usuario
export type UpdateCurrentUserPasswordFormType = Pick<Auth, 'current_password' | 'password' | 'password_confirmation'>

export type confirmToken = Pick<Auth, 'token'>
// para la revision de contrase;a al momento de eliminar proyecto
export type checkPasswordFormType = Pick<Auth, 'password'>

/** Users */
// asi estos diciendo que quiero esos dos campos del authSchema
export const userSchema = authSchema.pick({
    name: true,
    email: true
    // extend es para extender el Schema y agregarle mas porpiedades
}).extend({
    _id: z.string()
})

export type UserType = z.infer<typeof userSchema>
// con los pick le digo que datos son los que quiero para este type nada mas
export type UserProfileFormType = Pick<UserType, 'name' | 'email'>


/** Notes*/
const noteSchema = z.object({
    // va asi por que este es el que viene desde mongoose
    _id: z.string(),
    content: z.string(),
    createdBy: userSchema,
    task: z.string(),
    // para traer la fecha que fue creada la nota
    createdAt: z.string()
})

export type NotesType = z.infer<typeof noteSchema>
export type NoteFromDataType = Pick<NotesType, 'content'>


/** Tasks*/
export const taskStatusSchema = z.enum(["pending", "onHold", "inProgress", "underReview", "completed"])
export type TaskStatus = z.infer<typeof taskStatusSchema>

export const taskSchema = z.object({
    _id: z.string(),
    name: z.string(),
    description: z.string(),
    project: z.string(),
    // estas dos vienen como fechas pero en JSON no se respetan los tipos de datos entonces son string
    createdAt: z.string(),
    updatedAt: z.string(),
    // le digo que status tiene que tener una de las de arriba
    status: taskStatusSchema,
    // le digo que puede ser el tipo userSchema o tipo null que es cuando la tarea esta en pendiente
    // completedBy: userSchema.or(z.null())
    // como ahora guardamos un historial cambiamos arreglo y dentro lo que ocupamos el objeto con la informacion
    completedBy: z.array(z.object({
        // asi lo retorna mongoo x eso 
        _id: z.string(),
        user: userSchema,
        status: taskStatusSchema
    })),
    notes: z.array(noteSchema.extend({
        createdBy: userSchema
    }))
})

export const taskProjectSchema = taskSchema.pick({
    _id: true,
    name: true,
    description: true,
    status: true
})

export type Task = z.infer<typeof taskSchema>
// solo para obtener los campos de name y description del type Task
export type TaskFormData = Pick<Task, "name" | 'description'>
// para las tareas que estan en un proyecto
export type TaskProjectType = z.infer<typeof taskProjectSchema>

/** Projects*/
// Validar datos que vienen de una API
export const projectSchema = z.object({
    _id: z.string(),
    projectName: z.string(),
    clientName: z.string(),
    description: z.string(),
    manager: z.string(),
    // este tasks va a tener la forma del Schema mencionado
    tasks: z.array(taskProjectSchema),
    // se hace asi en el video 650 (ultimos ajustes del controlador) pero no me funciona da un error de Ninguna sobrecarga coincide con esta llamada
    // team: z.array(z.string(userSchema.pick({ _id: true })))
    // userSchema.shape._id es exactamente lo mismo que escribir z.string().
    team: z.array(userSchema.shape._id)
})

export const dashboardProjectShema = z.array(
    projectSchema.pick({
        _id: true,
        projectName: true,
        clientName: true,
        description: true,
        manager: true
    })
)
// Schema para la data que regresa la api al momento de editar proyecto
export const editProjectSchema = projectSchema.pick({
    projectName: true,
    clientName: true,
    description: true,
})

// estos son los type 
// Darle tipado a props o variables
export type Project = z.infer<typeof projectSchema>

// para no crear otro archivo
// pick para selecionar los campos que quiero dentro lo primero es el type y segundo los campos
export type ProjectFormData = Pick<Project, 'clientName' | 'description' | 'projectName'>


/** TEAM */
// le decimos q sea igual al userSchema pero solo con los 3 campos por si este anterior crece 
const teamMemberSchema = userSchema.pick({
    name: true,
    email: true,
    _id: true
})

export const teamMembersSchema = z.array(teamMemberSchema)
export type teamMemberType = z.infer<typeof teamMemberSchema>
export type teamMemberFormType = Pick<teamMemberType, 'email'>
