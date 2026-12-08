import type { TipoControlCroma } from "@/modelador/croma/agregarControl";
import { tiposHerramienta } from "./elementos/controles";

export const formatoControl = (tipo: TipoControlCroma) => `application/x-croma-control-${tipo}`;

export function obtenerControlArrastrado(datos: DataTransfer) {
    return tiposHerramienta.find((tipo) => datos.types.includes(formatoControl(tipo)));
}
