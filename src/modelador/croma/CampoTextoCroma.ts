import { SimpleField } from "../metamodelo/extensions/SimpleField";

export class CampoTextoCroma extends SimpleField {
    constructor(
        id: string,
        name: string,
        public readonly orden: number,
        public readonly textoVisible: string = "Campo de texto",
    ) {
        super(id, name);
    }
}
