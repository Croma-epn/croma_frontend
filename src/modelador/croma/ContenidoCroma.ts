import { ViewComponent } from "../metamodelo/core/ViewComponent";

export class ContenidoCroma extends ViewComponent {
    constructor(
        id: string,
        name: string,
        public readonly orden: number,
        public readonly textoVisible = "Contenido",
    ) {
        super(id, name);
    }
}
