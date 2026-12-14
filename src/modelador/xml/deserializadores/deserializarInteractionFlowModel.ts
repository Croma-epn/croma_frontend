import { InteractionFlowModel } from "../../metamodelo/core/InteractionFlowModel";
import type { ElementoXML } from "./atributos";
import { leerAtributoObligatorio } from "./atributos";
import { deserializarWindow } from "./deserializarWindow";
import { deserializarPantalla } from "./deserializarPantalla";

export function deserializarInteractionFlowModel(
    elemento: ElementoXML,
): InteractionFlowModel {
    if (elemento.tagName !== "InteractionFlowModel") {
        throw new Error(
            `Se esperaba InteractionFlowModel y se recibió ${elemento.tagName}.`,
        );
    }

    const id = leerAtributoObligatorio(elemento, "id");
    const nombre = leerAtributoObligatorio(elemento, "name");

    const modelo = new InteractionFlowModel(id, nombre);

    for (const hijo of elemento.children) {
        switch (hijo.tagName) {
            case "Pantalla":
                modelo.interactionFlowModelElements.push(deserializarPantalla(hijo));
                break;

            case "Window": {
                const ventana = deserializarWindow(hijo);

                modelo.interactionFlowModelElements.push(ventana);

                break;
            }

            default:
                throw new Error(
                    `No existe un deserializador para ${hijo.tagName}.`,
                );
        }
    }

    return modelo;
}
