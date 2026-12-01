import { LuFolder, LuSearch } from "react-icons/lu";

export const EstadoVacioProyectos = ({
    busqueda = "",
}: {
    busqueda?: string;
}) => {
    const Icono = busqueda ? LuSearch : LuFolder;

    return (
        <div className="rounded-tarjeta border border-dashed border-neutro-200 bg-superficie px-6 py-10 text-center">
            <Icono
                aria-hidden="true"
                className="mx-auto mb-2 size-6 text-neutro-400"
            />
            <h2 className="mb-1.5 font-titulo text-destacado font-extrabold">
                {busqueda ? "Sin resultados" : "Aún no tienes proyectos"}
            </h2>
            <p className="wrap-anywhere text-etiqueta text-texto-secundario">
                {busqueda
                    ? `No encontramos proyectos que coincidan con «${busqueda}».`
                    : "Crea tu primer proyecto con el botón «Crear proyecto»."}
            </p>
        </div>
    );
};