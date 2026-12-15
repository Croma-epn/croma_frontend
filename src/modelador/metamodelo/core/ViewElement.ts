import { InteractionFlowElement } from "./InteractionFlowElement";
import type { ViewElementEvent } from "./ViewElementEvent";

export class ViewElement extends InteractionFlowElement {
    public readonly viewElementEvents: ViewElementEvent[] = [];

    constructor(id: string, name: string) {
        super(id, name);
    }
}
