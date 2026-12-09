import type { InteractionFlowModelElement } from "./InteractionFlowModelElement";
import type { NamedElement } from "./NamedElement";

export interface Parameter extends NamedElement, InteractionFlowModelElement {
    readonly direction: "in";
}