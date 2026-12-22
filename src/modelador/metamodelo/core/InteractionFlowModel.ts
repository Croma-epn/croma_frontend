import { NamedElement } from "./NamedElement";
import type { InteractionFlowModelElement } from "./InteractionFlowModelElement";

export class InteractionFlowModel extends NamedElement {
    readonly interactionFlowModelElements: InteractionFlowModelElement[] = [];

    constructor(id: string, name: string) {
        super(id, name);
    }
}