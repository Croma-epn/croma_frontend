import { Pantalla } from "../../metamodelo/croma/Pantalla";
import { serializarPantalla } from "./serializarPantalla";
import type { XMLBuilder } from "xmlbuilder2";
import type { InteractionFlowModel } from "../../metamodelo/core/InteractionFlowModel";
import { Window } from "../../metamodelo/extensions/Window";
import { serializarWindow } from "./serializarWindow";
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
        } else if (hijo instanceof Window) {
            serializarWindow(elemento, hijo);
        } else {
            throw new Error(
                `No existe un serializador para el elemento ${hijo.id}.`,
            );
        }
    }
}
