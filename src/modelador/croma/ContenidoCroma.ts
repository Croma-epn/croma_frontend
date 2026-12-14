import { ViewComponent } from "../metamodelo/core/ViewComponent";
import type { PantallaCroma } from "./PantallaCroma";

export class ContenidoCroma extends ViewComponent {
    constructor(
        id: string,
        name: string,
        pantalla: PantallaCroma,
        public readonly textoVisible = "Contenido",
    ) {
        super(id, name);
        this.viewContainer = pantalla;
    }
}
