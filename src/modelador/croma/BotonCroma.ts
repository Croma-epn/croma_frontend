import { ViewElementEvent } from "../metamodelo/core/ViewElementEvent";
import { Pantalla } from "../metamodelo/croma/Pantalla";

export class BotonCroma extends ViewElementEvent {
    constructor(
        id: string,
        name: string,
        pantalla: Pantalla,
        public readonly orden: number,
        public readonly textoVisible = "Botón",
    ) {
        super(id, name, pantalla);
    }
}
