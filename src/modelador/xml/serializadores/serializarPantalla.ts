import type { XMLBuilder } from "xmlbuilder2";
import { BotonCroma } from "../../croma/BotonCroma";
import { FormularioCroma } from "../../croma/FormularioCroma";
import type { Pantalla } from "../../metamodelo/croma/Pantalla";
import { Parrafo } from "../../metamodelo/croma/Parrafo";
import { serializarNamedElement } from "./serializarNamedElement";
import { serializarParrafo } from "./serializarParrafo";

export function serializarPantalla(
    padre: XMLBuilder,
    pantalla: Pantalla,
): void {
    const { coorX, coorY } = pantalla.visual;

    if (!Number.isFinite(coorX) || !Number.isFinite(coorY)) {
        throw new Error(
            `Las coordenadas de ${pantalla.codigo} deben ser números finitos.`,
        );
    }

    // En HU07 los botones y formularios con sus controles solo viven en el lienzo.
    if (pantalla.viewElementEvents.some(evento => !(evento instanceof BotonCroma))) {
        throw new Error(
            `Todavía no se pueden serializar los eventos de ${pantalla.codigo}.`,
        );
    }

    const elemento = padre.ele("Pantalla");

    // Atributos de NamedElement
    serializarNamedElement(elemento, pantalla);

    // Atributos de ViewContainer
    if (pantalla.isDefault) {
        elemento.att("isDefault", "true");
    }

    if (pantalla.isLandmark) {
        elemento.att("isLandmark", "true");
    }

    if (pantalla.isXOR) {
        elemento.att("isXOR", "true");
    }

    // Atributos de Window
    if (pantalla.isModal) {
        elemento.att("isModal", "true");
    }

    if (pantalla.isNewWindow) {
        elemento.att("isNewWindow", "true");
    }

    // Atributos de Pantalla y Visual
    elemento.att("nombreNegocio", pantalla.nombreNegocio);
    elemento.att("codigo", pantalla.codigo);
    elemento.att("coorX", String(coorX));
    elemento.att("coorY", String(coorY));

    // Elementos contenidos
    for (const hijo of pantalla.viewElements) {
        if (hijo instanceof FormularioCroma) continue;
        if (hijo instanceof Parrafo) {
            serializarParrafo(elemento, hijo);
        } else {
            throw new Error(
                "El modelo contiene un elemento que todavía no se puede guardar.",
            );
        }
    }
}
