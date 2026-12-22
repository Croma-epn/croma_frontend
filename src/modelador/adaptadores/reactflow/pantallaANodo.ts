import type { NodoPantalla } from "@/interfaces/modelador/elementos/pantalla";
import type { Pantalla } from "../../metamodelo/croma/Pantalla";
import { proyectarPantalla } from "../../presentacion/proyectarPantalla";

export function pantallaANodo(pantalla: Pantalla): NodoPantalla {
    return {
        id: pantalla.id,
        type: "pantalla",
        position: {
            x: pantalla.visual.coorX,
            y: pantalla.visual.coorY,
        },
        data: {
            codigo: pantalla.codigo,
            nombre: pantalla.nombreNegocio,
            nombreTecnico: pantalla.name,
            elementos: proyectarPantalla(pantalla),
        },
    };
}
