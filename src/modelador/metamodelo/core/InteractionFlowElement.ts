import { NamedElement } from "./NamedElement";
import type { InteractionFlowModelElement } from "./InteractionFlowModelElement";

export abstract class InteractionFlowElement
    extends NamedElement
    implements InteractionFlowModelElement {}
