import type { XMLBuilder } from "xmlbuilder2";
import type { InteractionFlowModel } from "../../metamodelo/core/InteractionFlowModel";
import { Pantalla } from "../../metamodelo/croma/Pantalla";
import { serializarPantalla } from "./serializarPantalla";
import { serializarNamedElement } from "./serializarNamedElement";

export function serializarInteractionFlowModel(
    padre: XMLBuilder,
    modelo: InteractionFlowModel,
): void {
    const elemento = padre.ele("InteractionFlowModel");

    serializarNamedElement(elemento, modelo);

    for (const hijo of modelo.interactionFlowModelElements) {
        if (hijo instanceof Pantalla) {
            serializarPantalla(elemento, hijo);
        } else {
            throw new Error(
                "El modelo contiene un elemento que todavía no se puede guardar.",
            );
        }
    }
}