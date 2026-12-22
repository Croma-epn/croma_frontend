import type { XMLBuilder } from "xmlbuilder2";
import type { DomainModel } from "../../metamodelo/core/DomainModel";
import { serializarNamedElement } from "./serializarNamedElement";

export function serializarDomainModel(
    padre: XMLBuilder,
    modelo: DomainModel,
): void {
    const elemento = padre.ele("DomainModel");

    serializarNamedElement(elemento, modelo);
}