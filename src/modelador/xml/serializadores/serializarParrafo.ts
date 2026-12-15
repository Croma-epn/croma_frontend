import type { XMLBuilder } from "xmlbuilder2";
import type { Parrafo } from "../../metamodelo/croma/Parrafo";
import { serializarNamedElement } from "./serializarNamedElement";

export function serializarParrafo(
    padre: XMLBuilder,
    parrafo: Parrafo,
): void {
    const elemento = padre.ele("Parrafo");

    serializarNamedElement(elemento, parrafo);

    elemento.att("nombreTecnico", parrafo.nombreTecnico);
    elemento.txt(parrafo.texto);
}