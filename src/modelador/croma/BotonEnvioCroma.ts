import { OnSubmitEvent } from "../metamodelo/extensions/OnSubmitEvent";

export class BotonEnvioCroma extends OnSubmitEvent {
    constructor(
        id: string,
        name: string,
        public readonly orden: number,
        public readonly textoVisible = "Botón",
    ) {
        super(id, name);
    }
}
