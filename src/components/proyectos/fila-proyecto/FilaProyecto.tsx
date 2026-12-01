import Image from "next/image";
import { LuChevronRight } from "react-icons/lu";
import type { Proyecto } from "@/interfaces/proyecto/proyecto";

const formatoFecha = new Intl.DateTimeFormat("es-EC", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "America/Guayaquil",
});

export const FilaProyecto = ({ proyecto }: { proyecto: Proyecto }) => {
    const iniciales = proyecto.nombre
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((palabra) => palabra.charAt(0))
        .join("")
        .toLocaleUpperCase("es");

    const fecha = formatoFecha.format(new Date(proyecto.actualizado_en));
    const pantallas = proyecto.cantidad_pantallas === 1 ? "pantalla" : "pantallas";

    return (
        <article className="flex w-full cursor-pointer items-center gap-4 rounded-tarjeta border border-borde bg-superficie px-4 py-3 transition-[border-color,box-shadow] duration-150 hover:border-morado-200 hover:shadow-tarjeta">
            <div className="relative grid size-13 shrink-0 place-items-center overflow-hidden rounded-control bg-portada-proyecto">
                {proyecto.portada ? (
                    <Image
                        src={proyecto.portada}
                        alt={`Portada de ${proyecto.nombre}`}
                        fill
                        sizes="52px"
                        className="object-cover"
                    />
                ) : (
                    <span
                        aria-hidden="true"
                        className="font-titulo text-subtitulo font-extrabold tracking-tighter text-portada-iniciales/55"
                    >
                        {iniciales}
                    </span>
                )}
            </div>

            <div className="min-w-0 flex-1">
                <h3 className="mb-1 truncate font-titulo text-cuerpo font-extrabold tracking-tight">
                    {proyecto.nombre}
                </h3>
                <p className="truncate text-nota text-texto-secundario">
                    {proyecto.descripcion || "Sin descripción."}
                </p>
            </div>

            <div className="flex shrink-0 items-center gap-3 text-nota text-texto-secundario max-[760px]:hidden">
                <span>
                    Actualizado <time dateTime={proyecto.actualizado_en}>{fecha}</time>
                </span>
                <span className="rounded-[6px] bg-fondo px-1.5 py-1 whitespace-nowrap">
                    {proyecto.cantidad_pantallas} {pantallas}
                </span>
            </div>

            <LuChevronRight
                aria-hidden="true"
                className="ml-0.5 size-3.5 shrink-0 text-neutro-400"
            />
        </article>
    );
};