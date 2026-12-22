import { DomainModel } from "../../metamodelo/core/DomainModel";
import type { ElementoXML } from "./atributos";
import { leerAtributoObligatorio } from "./atributos";

export function deserializarDomainModel(
    elemento: ElementoXML,
): DomainModel {
    if (elemento.tagName !== "DomainModel") {
        throw new Error(
            `Se esperaba DomainModel y se recibió ${elemento.tagName}.`,
        );
    }

    if (elemento.childElementCount > 0) {
        throw new Error(
            "La deserialización de elementos del dominio todavía no está implementada.",
        );
    }

    const id = leerAtributoObligatorio(elemento, "id");
    const nombre = leerAtributoObligatorio(elemento, "name");

    return new DomainModel(id, nombre);
}