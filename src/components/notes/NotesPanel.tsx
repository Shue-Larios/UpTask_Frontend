import type { Task } from "@/types/index"
import { AddNoteForm } from "./AddNoteForm"
import { NoteDetail } from "./NoteDetail"

type NotesPanelProps = {
  // el digo que esl tipe de task traiga solo la parte de las notas
  notes: Task['notes']
}

export const NotesPanel = ({ notes }: NotesPanelProps) => {
  return (
    <>
      <AddNoteForm />

      <div className="divide-y divide-gray-100 mt-10">
        {notes.length ?
          <>
            <p className="font-bold text-2xl text-slate-600 my-5">Notas:</p>
            {notes.map(note => <NoteDetail key={note._id} note={note} />)}
          </>
          : <p className="text-gray-500 text-center pt-3 ">No hay Notas</p>
        }

  
      </div >


    </>
  )
}
