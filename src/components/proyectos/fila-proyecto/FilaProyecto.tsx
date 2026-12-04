import Image from "next/image";
import { LuChevronRight } from "react-icons/lu";
import type { Proyecto } from "@/interfaces/proyecto/proyecto";
import Link from "next/link";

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
        <Link href={`/proyecto/${proyecto.id}`} className="flex w-full cursor-pointer items-center gap-separacion-lg rounded-tarjeta border border-borde bg-superficie px-relleno-lg py-relleno-md [transition:border-color_var(--croma-duracion-rapida),box-shadow_var(--croma-duracion-rapida)] hover:border-borde-principal hover:shadow-elevada">
            <div className="relative grid w-miniatura h-miniatura shrink-0 place-items-center overflow-hidden rounded-control [background:var(--croma-fondo-portada)]">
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
                        className="text-portada-iniciales estilo-titulo-lg tracking-titulo opacity-(--croma-opacidad-iniciales)"
                    >
                        {iniciales}
                    </span>
                )}
            </div>

            <div className="min-w-0 flex-1">
                <h3 className="mb-margen-xs truncate estilo-titulo-md tracking-subtitulo">
                    {proyecto.nombre}
                </h3>
                <p className="truncate estilo-cuerpo-sm text-texto-secundario">
                    {proyecto.descripcion ||
                        "Sin descripción. Abre el proyecto para comenzar a modelar sus pantallas."}
                </p>
            </div>

            <div className="flex shrink-0 items-center gap-separacion-md estilo-cuerpo-sm text-texto-secundario max-celular:hidden">
                <span>
                    Actualizado <time dateTime={proyecto.actualizado_en}>{fecha}</time>
                </span>
                <span className="rounded-xs bg-fondo px-relleno-sm py-relleno-xs whitespace-nowrap">
                    {proyecto.cantidad_pantallas} {pantallas}
                </span>
            </div>

            <LuChevronRight
                aria-hidden="true"
                className="ml-margen-2xs w-icono-sm h-icono-sm shrink-0 text-texto-tenue"
            />
        </Link>
    );
};
