import { Parrafo } from "../../metamodelo/croma/Parrafo";
import type { ElementoXML } from "./atributos";
import { leerAtributoObligatorio } from "./atributos";

export function deserializarParrafo(
    elemento: ElementoXML,
): Parrafo {
    if (elemento.tagName !== "Parrafo") {
        throw new Error(
            `Se esperaba Parrafo y se recibió ${elemento.tagName}.`,
        );
    }

    if (elemento.childElementCount > 0) {
        throw new Error(
            "Un párrafo no puede contener otros elementos XML.",
        );
    }

    const id = leerAtributoObligatorio(elemento, "id");
    // Los documentos anteriores guardaban el nombre técnico por separado.
    const nombreTecnico = elemento.getAttribute("nombreTecnico") ?? leerAtributoObligatorio(elemento, "name");

    const texto = elemento.textContent ?? "";

    return new Parrafo(id, nombreTecnico, texto);
}
