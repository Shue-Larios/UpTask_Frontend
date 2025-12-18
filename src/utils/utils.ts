// funciona si traigo la fecha de la base de datos mongoose 
// esta funcion toma una fecha de tipo isoString 
// : string dice que retorna un dato de tipo string ya formateado
export function formatDate(isoString: string): string {
    const date = new Date(isoString)
    // definimos lo que se conoce como un formatter
    const formatter = new Intl.DateTimeFormat('es-ES', {
        year: "numeric",
        month: 'long',
        day: 'numeric'
    })
    return formatter.format(date)
}