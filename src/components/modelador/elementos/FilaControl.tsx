import type { ControlEnLienzo } from "@/interfaces/modelador/elementos/pantalla";
import { herramientasControl } from "@/modelador/presentacion/controles";

interface FilaControlProps {
    control: ControlEnLienzo;
    seleccionada?: boolean;
}

export function FilaControl({
    control,
    seleccionada = false,
}: FilaControlProps) {
    const { id, texto, tipo } = control;
    const { icono: Icono, nombre: nombreHerramienta } = herramientasControl[tipo === "envio" ? "boton" : tipo];
    const etiquetaTipo = tipo === "boton" ? "Botón · navega"
        : tipo === "envio" ? "Botón · envía datos"
            : nombreHerramienta;
    return (
        <li>
            <button
                type="button"
                data-elemento-id={id}
                aria-pressed={seleccionada}
                className={`flex w-full cursor-pointer items-center gap-separacion-xs rounded-control bg-superficie px-relleno-sm py-relleno-xs text-left ${seleccionada ? "[border:var(--croma-borde-seleccion)_solid_var(--croma-color-principal)] shadow-anillo-borde" : "border border-lienzo-borde"}`}
            >
                <Icono aria-hidden="true" className="size-icono-sm shrink-0 text-principal" />
                <span className="min-w-0 flex-1 truncate estilo-etiqueta-sm">
                    {tipo === "parrafo" && !texto ? "Párrafo sin texto" : texto}
                </span>
                <span className="shrink-0 estilo-nota-sm text-texto-secundario">{etiquetaTipo}</span>
            </button>
        </li>
    );
}
