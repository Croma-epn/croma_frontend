import { InteractionFlowElement } from "./InteractionFlowElement";
import type { ViewContainer } from "./ViewContainer";
import type { ViewElementEvent } from "./ViewElementEvent";

export class ViewElement extends InteractionFlowElement {
    public viewContainer?: ViewContainer;
    public readonly viewElementEvents: ViewElementEvent[] = [];
}
