import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { tokenPx } from "@/lib/tokens";
import { LuEllipsisVertical, LuPencil } from "react-icons/lu";

interface MenuProyectoProps {
    nombreProyecto: string;
    onEditar?: () => void;
    compacto?: boolean;
}

export const MenuProyecto = ({ nombreProyecto, onEditar, compacto = false }: MenuProyectoProps) => {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                aria-label={`Opciones de ${nombreProyecto}`}
                className={`grid ${compacto ? "h-alto-control-denso" : "h-alto-control-mini"} aspect-square cursor-pointer place-items-center rounded-sm border-0 bg-transparent p-0 text-texto-secundario hover:bg-principal-suave hover:text-principal aria-expanded:bg-principal-suave aria-expanded:text-principal focus-visible:[outline:var(--croma-foco-ancho)_solid_var(--croma-color-foco)] focus-visible:[outline-offset:var(--croma-foco-separacion)]`}
            >
                <LuEllipsisVertical aria-hidden="true" className="size-icono-lg" />
            </DropdownMenuTrigger>

            <DropdownMenuContent
                align="end"
                sideOffset={() => tokenPx("margen-menu")}
            >
                <DropdownMenuItem onClick={onEditar}>
                    <LuPencil aria-hidden="true" className="size-icono-sm" />
                    Editar proyecto
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
