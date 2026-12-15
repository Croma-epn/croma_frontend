import { ViewComponent } from "../core/ViewComponent";

export class Parrafo extends ViewComponent {
    constructor(
        id: string,
        name: string,
        public readonly nombreTecnico: string,
        public readonly texto: string,
    ) {
        super(id, name);
    }
}