import { tiposControlCroma, type TipoControlCroma } from "@/modelador/croma/agregarControl";

export const formatoControl = (tipo: TipoControlCroma) => `application/x-croma-control-${tipo}`;

export function obtenerControlArrastrado(datos: DataTransfer) {
    return tiposControlCroma.find((tipo) => datos.types.includes(formatoControl(tipo)));
}
