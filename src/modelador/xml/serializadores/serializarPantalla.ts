import type { XMLBuilder } from "xmlbuilder2";
import type { Pantalla } from "../../metamodelo/croma/Pantalla";
import { serializarAtributosWindow } from "./serializarWindow";

export function serializarPantalla(padre: XMLBuilder, pantalla: Pantalla): void {
    const { coorX, coorY } = pantalla.visual;
    if (!Number.isFinite(coorX) || !Number.isFinite(coorY)) {
        throw new Error(`Las coordenadas de ${pantalla.id} deben ser números finitos.`);
    }

    const elemento = padre.ele("Pantalla");
    serializarAtributosWindow(elemento, pantalla);
    elemento.att("nombreTecnico", pantalla.nombreTecnico);
    elemento.att("coorX", String(coorX));
    elemento.att("coorY", String(coorY));
}
