import { Pantalla } from "../../metamodelo/croma/Pantalla";
import { Visual } from "../../metamodelo/croma/Visual";
import type { ElementoXML } from "./atributos";
import { leerAtributoObligatorio } from "./atributos";
import { leerAtributosWindow } from "./deserializarWindow";

function leerCoordenada(elemento: ElementoXML, atributo: "coorX" | "coorY"): number {
    const texto = leerAtributoObligatorio(elemento, atributo).trim();
    const valor = Number(texto);
    if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(texto) || !Number.isFinite(valor)) {
        throw new Error(`Coordenada ${atributo} inválida en Pantalla.`);
    }
    return valor;
}

export function deserializarPantalla(elemento: ElementoXML): Pantalla {
    if (elemento.tagName !== "Pantalla") {
        throw new Error(`Se esperaba Pantalla y se recibió ${elemento.tagName}.`);
    }

    const pantalla = new Pantalla(
        leerAtributoObligatorio(elemento, "id"),
        leerAtributoObligatorio(elemento, "name"),
        leerAtributoObligatorio(elemento, "nombreTecnico"),
        new Visual(leerCoordenada(elemento, "coorX"), leerCoordenada(elemento, "coorY")),
    );
    leerAtributosWindow(elemento, pantalla);
    return pantalla;
}
