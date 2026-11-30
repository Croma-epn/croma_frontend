import Image from "next/image";
import type { Proyecto } from "@/interfaces/proyecto/proyecto";

const formatoFecha = new Intl.DateTimeFormat("es-EC", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "America/Guayaquil",
});

export const TarjetaProyecto = ({ proyecto }: { proyecto: Proyecto }) => {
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
        <article className="flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-tarjeta border border-borde bg-superficie transition-[border-color,box-shadow] duration-150 hover:border-morado-200 hover:shadow-tarjeta">
            <div className="relative grid h-23 shrink-0 place-items-center bg-portada-proyecto max-[760px]:h-32.5">
                {proyecto.portada ? (
                    <Image
                        src={proyecto.portada}
                        alt={`Portada de ${proyecto.nombre}`}
                        fill
                        sizes="(max-width: 760px) 100vw, (max-width: 1100px) 33vw, (max-width: 1240px) 25vw, 280px"
                        className="object-cover"
                    />
                ) : (
                    <span
                        aria-hidden="true"
                        className="font-titulo text-iniciales-proyecto font-extrabold tracking-tighter text-portada-iniciales/55"
                    >
                        {iniciales}
                    </span>
                )}
            </div>

            <div className="flex flex-1 flex-col px-4 pt-3 pb-4">
                <h3 className="mb-2 font-titulo text-cuerpo font-extrabold tracking-tight wrap-anywhere">
                    {proyecto.nombre}
                </h3>

                <p className="line-clamp-2 text-nota leading-[1.7] text-texto-secundario">
                    {proyecto.descripcion ||
                        "Sin descripción. Abre el proyecto para comenzar a modelar sus pantallas."}
                </p>

                <div className="mt-auto flex items-center justify-between gap-2 pt-4 text-nota text-texto-secundario">
                    <span>
                        Actualizado <time dateTime={proyecto.actualizado_en}>{fecha}</time>
                    </span>
                    <span className="shrink-0 rounded-[6px] bg-fondo px-1.5 py-1 whitespace-nowrap">
                        {proyecto.cantidad_pantallas} {pantallas}
                    </span>
                </div>
            </div>
        </article>
    );
}
