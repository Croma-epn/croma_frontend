import type { XMLBuilder } from "xmlbuilder2";
import type { Window } from "../../metamodelo/extensions/Window";
import { serializarNamedElement } from "./serializarNamedElement";

export function serializarWindow(
    padre: XMLBuilder,
    ventana: Window,
): void {
    serializarAtributosWindow(padre.ele("Window"), ventana);
}

export function serializarAtributosWindow(elemento: XMLBuilder, ventana: Window): void {
    if (ventana.viewElements.length || ventana.viewElementEvents.length) {
        throw new Error(`Todavía no se puede serializar el contenido de ${ventana.id}.`);
    }

    serializarNamedElement(elemento, ventana);

    if (ventana.isDefault) {
        elemento.att("isDefault", "true");
    }

    if (ventana.isLandmark) {
        elemento.att("isLandmark", "true");
    }

    if (ventana.isXOR) {
        elemento.att("isXOR", "true");
    }

    if (ventana.isModal) {
        elemento.att("isModal", "true");
    }

    if (ventana.isNewWindow) {
        elemento.att("isNewWindow", "true");
    }
}
