import { useNavigate } from "react-router-dom";



export const NotFoundPage = () => {

    const navigate = useNavigate();


    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-gray-800 px-4">
            <h1 className="text-9xl font-extrabold text-blue-600 mb-4">404</h1>
            <h2 className="text-2xl font-semibold mb-2">Página no encontrada</h2>
            <p className="text-gray-600 text-center max-w-md mb-6">
                Lo sentimos, la página que estás buscando no existe o fue movida.
            </p>
            <button
                onClick={() => navigate("/")}
                className="px-6 cursor-pointer py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
                Volver a proyectos
            </button>
        </div>
    );
}

