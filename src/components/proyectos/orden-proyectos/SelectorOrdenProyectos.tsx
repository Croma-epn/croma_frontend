import { LuArrowDownWideNarrow, LuChevronDown } from "react-icons/lu";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { OrdenProyectos } from "@/lib/orden-proyectos";
import { tokenPx } from "@/lib/tokens";

const etiquetas: Record<OrdenProyectos, string> = {
    recientes: "Más recientes",
    antiguos: "Más antiguos",
};

export const SelectorOrdenProyectos = ({ orden, onCambiar }: {
    orden: OrdenProyectos;
    onCambiar: (orden: OrdenProyectos) => void;
}) => {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                aria-label={`Ordenar por: ${etiquetas[orden]}`}
                className="group inline-flex h-alto-control min-w-ancho-selector cursor-pointer items-center justify-between gap-separacion-xs whitespace-nowrap rounded-control border border-borde-campo bg-superficie px-relleno-lg text-texto-fuerte estilo-etiqueta-sm [transition:border-color_var(--croma-duracion-rapida),background_var(--croma-duracion-rapida),color_var(--croma-duracion-rapida)] enabled:hover:border-borde-principal enabled:hover:bg-principal-palido enabled:hover:text-principal aria-expanded:border-principal-tenue aria-expanded:bg-principal-palido aria-expanded:text-principal focus-visible:[outline:var(--croma-foco-ancho)_solid_var(--croma-color-foco)] focus-visible:[outline-offset:var(--croma-foco-separacion)] max-celular-sm:min-w-ancho-selector-sm max-celular-sm:px-relleno-md"
            >
                <LuArrowDownWideNarrow aria-hidden="true" className="hidden size-icono-sm text-texto-tenue max-celular-sm:inline-block" />
                <span className="font-semi text-texto-secundario max-celular-sm:hidden">Ordenar por:</span>
                <span className="text-texto group-enabled:hover:text-principal group-aria-expanded:text-principal">{etiquetas[orden]}</span>
                <LuChevronDown aria-hidden="true" className="ml-margen-xs size-icono-xs text-texto-tenue [transition:transform_var(--croma-duracion-normal)] group-aria-expanded:rotate-180" />
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" sideOffset={() => tokenPx("margen-menu")}>
                <DropdownMenuGroup>
                    <DropdownMenuLabel className="px-relleno-md text-texto-secundario estilo-etiqueta-sm tracking-amplio uppercase">
                        Fecha de modificación
                    </DropdownMenuLabel>
                    <DropdownMenuRadioGroup
                        aria-label="Fecha de modificación"
                        value={orden}
                        onValueChange={(valor: unknown) => {
                            if (valor === "recientes" || valor === "antiguos") onCambiar(valor);
                        }}
                    >
                        <DropdownMenuRadioItem value="recientes" closeOnClick>{etiquetas.recientes}</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="antiguos" closeOnClick>{etiquetas.antiguos}</DropdownMenuRadioItem>
                    </DropdownMenuRadioGroup>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
