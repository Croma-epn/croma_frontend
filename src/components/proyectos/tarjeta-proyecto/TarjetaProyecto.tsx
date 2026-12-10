import Link from "next/link";
import Image from "next/image";
import type { Proyecto } from "@/interfaces/proyecto/proyecto";
import { MenuProyecto } from "../menu-proyecto/MenuProyecto";

const formatoFecha = new Intl.DateTimeFormat("es-EC", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "America/Guayaquil",
});

export const TarjetaProyecto = ({
    proyecto,
    onEditar,
}: {
    proyecto: Proyecto;
    onEditar: () => void;
}) => {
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
        <article className="relative isolate flex min-w-0 flex-col overflow-hidden rounded-tarjeta border border-borde bg-superficie [transition:border-color_var(--croma-duracion-rapida),box-shadow_var(--croma-duracion-rapida)] hover:border-borde-principal hover:shadow-elevada">
            <div className="relative grid h-alto-portada shrink-0 place-items-center [background:var(--croma-fondo-portada)] max-celular:h-alto-portada-amplia">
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
                        className="text-portada-iniciales estilo-titulo-3xl tracking-titulo opacity-(--croma-opacidad-iniciales)"
                    >
                        {iniciales}
                    </span>
                )}
            </div>

            <div className="flex flex-1 flex-col px-relleno-lg pt-relleno-md pb-relleno-lg">
                <div className="mb-margen-sm flex items-start gap-separacion-sm">
                    <h3 className="m-0 min-w-0 flex-1 estilo-titulo-md tracking-subtitulo wrap-anywhere">
                        <Link
                            href={`/proyecto/${proyecto.id}`}
                            className="after:absolute after:inset-0 after:content-['']"
                        >
                            {proyecto.nombre}
                        </Link>
                    </h3>
                    <div className="relative flex-none">
                        <MenuProyecto nombreProyecto={proyecto.nombre} onEditar={onEditar} />
                    </div>
                </div>

                <p className="line-clamp-(--croma-descripcion-lineas) estilo-parrafo-sm text-texto-secundario">
                    {proyecto.descripcion ||
                        "Sin descripción. Abre el proyecto para comenzar a modelar sus pantallas."}
                </p>

                <div className="mt-auto flex items-center justify-between gap-separacion-sm pt-relleno-lg estilo-cuerpo-sm text-texto-secundario">
                    <span>
                        Actualizado <time dateTime={proyecto.actualizado_en}>{fecha}</time>
                    </span>
                    <span className="shrink-0 rounded-xs bg-fondo px-relleno-sm py-relleno-xs whitespace-nowrap">
                        {proyecto.cantidad_pantallas} {pantallas}
                    </span>
                </div>
            </div>
        </article>
    );
}
