import type { Element } from "./Element";
import type { InteractionFlowModel } from "./InteractionFlowModel";

export interface InteractionFlowModelElement extends Element {
    interactionFlowModel?: InteractionFlowModel;
}