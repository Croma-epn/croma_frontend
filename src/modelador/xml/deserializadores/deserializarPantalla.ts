import { Pantalla } from "../../metamodelo/croma/Pantalla";
import { Visual } from "../../metamodelo/croma/Visual";
import type { ElementoXML } from "./atributos";
import { leerAtributoObligatorio, leerBooleano } from "./atributos";
import { deserializarParrafo } from "./deserializarParrafo";

function leerCoordenada(
    elemento: ElementoXML,
    atributo: "coorX" | "coorY",
): number {
    const texto = leerAtributoObligatorio(elemento, atributo).trim();
    const valor = Number(texto);

    if (
        !/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(texto) ||
        !Number.isFinite(valor)
    ) {
        throw new Error(`Coordenada ${atributo} inválida en Pantalla.`);
    }

    return valor;
}

export function deserializarPantalla(
    elemento: ElementoXML,
): Pantalla {
    if (elemento.tagName !== "Pantalla") {
        throw new Error(
            `Se esperaba Pantalla y se recibió ${elemento.tagName}.`,
        );
    }

    // En el formato anterior, name contenía el nombre de negocio.
    const name = leerAtributoObligatorio(elemento, "name");
    const tecnicoAnterior = elemento.getAttribute("nombreNegocio") === null
        ? elemento.getAttribute("nombreTecnico")
        : null;
    const pantalla = new Pantalla(
        leerAtributoObligatorio(elemento, "id"),
        tecnicoAnterior ?? name,
        tecnicoAnterior === null ? leerAtributoObligatorio(elemento, "nombreNegocio") : name,
        leerAtributoObligatorio(elemento, "codigo"),
        new Visual(
            leerCoordenada(elemento, "coorX"),
            leerCoordenada(elemento, "coorY"),
        ),
    );

    // Atributos de ViewContainer
    pantalla.isDefault = leerBooleano(elemento, "isDefault");
    pantalla.isLandmark = leerBooleano(elemento, "isLandmark");
    pantalla.isXOR = leerBooleano(elemento, "isXOR");

    // Atributos de Window
    pantalla.isModal = leerBooleano(elemento, "isModal");
    pantalla.isNewWindow = leerBooleano(elemento, "isNewWindow");

    // Reconstruir los elementos contenidos
    for (const hijo of elemento.children) {
        switch (hijo.tagName) {
            case "Parrafo":
                pantalla.viewElements.push(
                    deserializarParrafo(hijo),
                );
                break;

            default:
                throw new Error(
                    `No existe un deserializador para ${hijo.tagName}.`,
                );
        }
    }

    return pantalla;
}
