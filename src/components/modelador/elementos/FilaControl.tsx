import type { LucideIcon } from "lucide-react";

interface FilaControlProps {
    id: string;
    icono: LucideIcon;
    texto: string;
    etiquetaTipo: string;
    seleccionada?: boolean;
}

export function FilaControl({
    id,
    icono: Icono,
    texto,
    etiquetaTipo,
    seleccionada = false,
}: FilaControlProps) {
    return (
        <li>
            <button
                type="button"
                data-elemento-id={id}
                aria-pressed={seleccionada}
                className={`flex w-full cursor-pointer items-center gap-separacion-xs rounded-control bg-superficie px-relleno-sm py-relleno-xs text-left ${seleccionada ? "[border:var(--croma-borde-seleccion)_solid_var(--croma-color-principal)] shadow-anillo-borde" : "border border-lienzo-borde"}`}
            >
                <Icono aria-hidden="true" className="size-icono-sm shrink-0 text-principal" />
                <span className="min-w-0 flex-1 truncate estilo-etiqueta-sm">{texto}</span>
                <span className="shrink-0 estilo-nota-sm text-texto-secundario">{etiquetaTipo}</span>
            </button>
        </li>
    );
}
