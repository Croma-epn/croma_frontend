import Link from "next/link";
import { LuChevronRight } from "react-icons/lu";

export const BotonProyecto = ({
    vista = "tablero",
}: {
    vista?: "tablero" | "lista";
}) => {
    const esLista = vista === "lista";

    return (
        <Link
            href="/proyecto/crear"
            className={`relative flex items-center overflow-hidden rounded-tarjeta border border-principal bg-principal text-superficie transition-[filter,box-shadow] duration-150 hover:brightness-107 hover:shadow-tarjeta focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-principal ${esLista
                ? "h-19 w-full gap-4 px-4 py-3"
                : "min-h-47.5 flex-col items-start justify-center p-4"
                }`}
        >
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -bottom-20 size-47.5 rounded-full border border-superficie/12 shadow-[0_0_0_24px_#ffffff08,0_0_0_45px_#ffffff08]"
            />

            <span
                aria-hidden="true"
                className={`relative grid size-10 shrink-0 place-items-center rounded-tarjeta bg-superficie/12 text-seccion leading-none ${esLista ? "text-superficie" : "mt-2 mb-4 text-panel-texto"
                    }`}
            >
                +
            </span>

            <span className="relative font-titulo text-destacado font-extrabold tracking-tight">
                Crear proyecto
            </span>

            {esLista && (
                <LuChevronRight
                    aria-hidden="true"
                    className="relative ml-auto size-4 shrink-0"
                />
            )}
        </Link>
    );
};
