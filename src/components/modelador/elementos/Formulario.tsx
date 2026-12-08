import { ClipboardList } from "lucide-react";
import type { FormularioEnLienzo } from "@/interfaces/modelador/elementos/pantalla";
import { FilaControl } from "./FilaControl";

interface FormularioProps {
    formulario: FormularioEnLienzo;
    elementoSeleccionadoId?: string;
    destinoArrastre?: boolean;
}

export function Formulario({ formulario, elementoSeleccionadoId, destinoArrastre }: FormularioProps) {
    const seleccionado = formulario.id === elementoSeleccionadoId;

    return (
        <li
            data-elemento-id={formulario.id}
            data-formulario-id={formulario.id}
            className={`cursor-pointer rounded-control bg-fondo p-relleno-sm ${destinoArrastre
                ? "[border:var(--croma-borde-seleccion)_dashed_var(--croma-color-principal)]"
                : seleccionado
                    ? "[border:var(--croma-borde-seleccion)_solid_var(--croma-color-principal)] shadow-anillo-borde"
                    : "border border-borde"}`}
        >
            <button
                type="button"
                aria-pressed={seleccionado}
                className="flex w-full cursor-pointer items-center gap-separacion-sm rounded-control text-left estilo-etiqueta-sm"
            >
                <ClipboardList aria-hidden="true" className="size-icono-sm shrink-0 text-principal" />
                <span className="min-w-0 flex-1 truncate">{formulario.texto}</span>
                <span aria-hidden="true" className="shrink-0 estilo-nota-sm text-texto-secundario">
                    Formulario
                </span>
            </button>
            <ul className="mt-margen-xs flex list-none flex-col gap-separacion-xs ps-relleno-lg">
                {formulario.controles.map((control) => (
                    <FilaControl
                        key={control.id}
                        control={control}
                        seleccionada={control.id === elementoSeleccionadoId}
                    />
                ))}
            </ul>
        </li>
    );
}
