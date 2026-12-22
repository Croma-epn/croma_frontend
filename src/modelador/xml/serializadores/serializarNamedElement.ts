import type { XMLBuilder } from "xmlbuilder2";
import type { NamedElement } from "../../metamodelo/core/NamedElement";

export function serializarNamedElement(
    elemento: XMLBuilder,
    modelo: NamedElement,
): void {
    elemento.att("id", modelo.id);
    elemento.att("name", modelo.name);
}