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
    const nombre = leerAtributoObligatorio(elemento, "name");
    const nombreTecnico = leerAtributoObligatorio(
        elemento,
        "nombreTecnico",
    );

    const texto = elemento.textContent ?? "";

    return new Parrafo(id, nombre, nombreTecnico, texto);
}