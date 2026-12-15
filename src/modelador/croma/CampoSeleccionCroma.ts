import { SelectionField } from "../metamodelo/extensions/SelectionField";

export class CampoSeleccionCroma extends SelectionField {
    constructor(
        id: string,
        name: string,
        public readonly orden: number,
        public readonly textoVisible = "Campo de selección",
    ) {
        super(id, name);
    }
}
