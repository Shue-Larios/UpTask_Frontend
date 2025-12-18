// esto es para la autorizacion para que puede hacer o que no el usuario

import type { Project, teamMemberType } from "../types";

// teamMemberType ponemos este type para que vaya mas enlazado ya que el userId es el que es colaborador x eso ese type
export const isManager = (managerId: Project['_id'], userId: teamMemberType['_id']) => {
    return managerId === userId
}