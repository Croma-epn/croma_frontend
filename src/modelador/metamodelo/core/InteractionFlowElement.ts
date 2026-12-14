import { NamedElement } from "./NamedElement";
import type { InteractionFlowModel } from "./InteractionFlowModel";
import type { InteractionFlowModelElement } from "./InteractionFlowModelElement";

export abstract class InteractionFlowElement extends NamedElement implements InteractionFlowModelElement {
    interactionFlowModel?: InteractionFlowModel;
}