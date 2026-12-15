import { CatchingEvent } from "./CatchingEvent";

export class ViewElementEvent extends CatchingEvent {
    constructor(id: string, name: string) {
        super(id, name);
    }
}
