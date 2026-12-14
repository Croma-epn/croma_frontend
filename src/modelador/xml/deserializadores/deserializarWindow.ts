import { Window } from "../../metamodelo/extensions/Window";
import type { ElementoXML } from "./atributos";
import { leerAtributoObligatorio, leerBooleano } from "./atributos";

export function deserializarWindow(elemento: ElementoXML): Window {
    if (elemento.tagName !== "Window") {
        throw new Error(
            `Se esperaba una etiqueta Window y se recibió ${elemento.tagName}.`,
        );
    }

    const id = leerAtributoObligatorio(elemento, "id");
    const nombre = leerAtributoObligatorio(elemento, "name");
    const ventana = new Window(id, nombre);
    leerAtributosWindow(elemento, ventana);
    return ventana;
}

export function leerAtributosWindow(elemento: ElementoXML, ventana: Window): void {
    if (elemento.childElementCount > 0) {
        throw new Error(
            "La deserialización de ventanas con elementos internos todavía no está implementada.",
        );
    }

    ventana.isDefault = leerBooleano(elemento, "isDefault");
    ventana.isLandmark = leerBooleano(elemento, "isLandmark");
    ventana.isXOR = leerBooleano(elemento, "isXOR");

    ventana.isModal = leerBooleano(elemento, "isModal");
    ventana.isNewWindow = leerBooleano(elemento, "isNewWindow");
}
