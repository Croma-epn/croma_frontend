import { LuFolder } from "react-icons/lu";

export const EstadoVacioProyectos = () => {
    return (
        <div className="rounded-tarjeta border border-dashed border-neutro-200 bg-superficie px-6 py-10 text-center">
            <LuFolder
                aria-hidden="true"
                className="mx-auto mb-2 size-6 text-neutro-400"
            />
            <h2 className="mb-1.5 font-titulo text-destacado font-extrabold">
                Aún no tienes proyectos
            </h2>
            <p className="text-etiqueta text-texto-secundario">
                Crea tu primer proyecto con el botón «Crear proyecto».
            </p>
        </div>
    );
}