import { SimpleField } from "../metamodelo/extensions/SimpleField";
import type { FormularioCroma } from "./FormularioCroma";

export class CampoTextoCroma extends SimpleField {
    constructor(
        id: string,
        name: string,
        formulario: FormularioCroma,
        public readonly orden: number,
        public readonly textoVisible: string = "Campo de texto",
    ) {
        super(id, name, formulario);
    }
}
