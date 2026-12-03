import { LuFolder, LuSearch } from "react-icons/lu";

export const EstadoVacioProyectos = ({
    busqueda = "",
}: {
    busqueda?: string;
}) => {
    const Icono = busqueda ? LuSearch : LuFolder;

    return (
        <div className="py-relleno-4xl px-relleno-2xl border border-dashed border-borde-campo rounded-tarjeta bg-superficie text-center">
            <Icono
                aria-hidden="true"
                className="w-icono-xl h-icono-xl mx-auto mb-margen-sm text-texto-tenue"
            />
            <h2 className="mb-margen-sm text-texto estilo-titulo-md">
                {busqueda ? "Sin resultados" : "Aún no tienes proyectos"}
            </h2>
            <p className="wrap-anywhere estilo-cuerpo-sm text-texto-secundario">
                {busqueda
                    ? `No encontramos proyectos que coincidan con «${busqueda}».`
                    : "Crea tu primer proyecto con el botón «Crear proyecto»."}
            </p>
        </div>
    );
};