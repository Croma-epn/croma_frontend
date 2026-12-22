import { ViewComponent } from "../core/ViewComponent";

export class Parrafo extends ViewComponent {
    constructor(
        id: string,
        name: string,
        public readonly texto: string = "Párrafo",
    ) {
        super(id, name);
    }
}
