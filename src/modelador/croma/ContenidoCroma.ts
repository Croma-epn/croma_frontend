import { ViewComponent } from "../metamodelo/core/ViewComponent";
import { Pantalla } from "../metamodelo/croma/Pantalla";

export class ContenidoCroma extends ViewComponent {
    constructor(
        id: string,
        name: string,
        pantalla: Pantalla,
        public readonly orden: number,
        public readonly textoVisible = "Contenido",
    ) {
        super(id, name);
        this.viewContainer = pantalla;
    }
}
