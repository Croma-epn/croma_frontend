import type { ControlEnLienzo } from "@/interfaces/modelador/elementos/pantalla";
import type { Parrafo } from "../../metamodelo/croma/Parrafo";

export function parrafoAControl(parrafo: Parrafo): ControlEnLienzo {
    return {
        id: parrafo.id,
        nombre: parrafo.name,
        nombreTecnico: parrafo.nombreTecnico,
        texto: parrafo.texto,
        tipo: "parrafo",
    };
}
