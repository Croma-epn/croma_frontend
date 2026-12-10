import { ViewElementEvent } from "../ifml/ViewElementEvent";
import type { PantallaCroma } from "./PantallaCroma";

export class BotonCroma extends ViewElementEvent {
    constructor(
        id: string,
        name: string,
        pantalla: PantallaCroma,
        public readonly textoVisible = "Botón",
    ) {
        super(id, name, pantalla);
    }
}
