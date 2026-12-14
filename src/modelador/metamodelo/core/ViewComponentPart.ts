import { InteractionFlowElement } from "./InteractionFlowElement";
import type { ViewComponent } from "./ViewComponent";

export class ViewComponentPart extends InteractionFlowElement {
    constructor(
        id: string,
        name: string,
        public readonly viewComponent: ViewComponent,
    ) {
        super(id, name);
    }
}