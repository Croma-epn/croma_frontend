import type { ControlEnLienzo } from "@/interfaces/modelador/elementos/pantalla";
import type { Parrafo } from "../../metamodelo/croma/Parrafo";

export function parrafoAControl(parrafo: Parrafo): ControlEnLienzo {
    return {
        id: parrafo.id,
        nombreTecnico: parrafo.name,
        texto: parrafo.texto,
        tipo: "parrafo",
    };
}
