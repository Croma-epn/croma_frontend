import { CatchingEvent } from "./CatchingEvent";
import type { ViewElement } from "./ViewElement";

export class ViewElementEvent extends CatchingEvent {
    constructor(
        id: string,
        name: string,
        public readonly viewElement: ViewElement,
    ) {
        super(id, name);
    }
}
