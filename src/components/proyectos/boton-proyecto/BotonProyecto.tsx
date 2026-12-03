import Link from "next/link";
import { LuChevronRight, LuPlus } from "react-icons/lu";

export const BotonProyecto = ({
    vista = "tablero",
}: {
    vista?: "tablero" | "lista";
}) => {
    const esLista = vista === "lista";

    return (
        <Link
            href="/proyecto/crear"
            className={`relative flex items-center overflow-hidden rounded-tarjeta border border-principal bg-principal text-texto-invertido cursor-pointer [transition:filter_var(--croma-duracion-rapida),box-shadow_var(--croma-duracion-rapida)] hover:[filter:brightness(var(--croma-brillo-hover))] hover:shadow-elevada focus-visible:[outline:var(--croma-foco-ancho)_solid_var(--croma-color-foco)] focus-visible:[outline-offset:var(--croma-foco-separacion)] ${esLista
                ? "h-alto-fila-crear min-h-alto-fila-crear w-full gap-separacion-lg px-relleno-lg py-relleno-md"
                : "min-h-alto-tarjeta-crear flex-col items-start justify-center p-relleno-lg"
                }`}
        >
            <span
                aria-hidden="true"
                className="pointer-events-none absolute right-(--croma-decoracion-desfase-sm) bottom-(--croma-decoracion-desfase-sm) w-(--croma-decoracion-circulo-sm) h-(--croma-decoracion-circulo-sm) rounded-completo border border-blanco-suave shadow-halo-doble"
            />

            <span
                aria-hidden="true"
                className={`relative grid w-caja-md h-caja-md shrink-0 place-items-center rounded-tarjeta bg-blanco-suave ${esLista ? "text-texto-invertido" : "mt-margen-sm mb-margen-lg text-panel-texto"
                    }`}
            >
                <LuPlus className="w-icono-xl h-icono-xl" />
            </span>

            <span className="relative estilo-titulo-md tracking-subtitulo">
                Crear proyecto
            </span>

            {esLista && (
                <LuChevronRight
                    aria-hidden="true"
                    className="relative ml-auto w-icono-md h-icono-md shrink-0"
                />
            )}
        </Link>
    );
};
