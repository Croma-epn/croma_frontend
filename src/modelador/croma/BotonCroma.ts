import { ViewElementEvent } from "../metamodelo/core/ViewElementEvent";

export class BotonCroma extends ViewElementEvent {
    constructor(
        id: string,
        name: string,
        public readonly orden: number,
        public readonly textoVisible = "Botón",
    ) {
        super(id, name);
    }
}
