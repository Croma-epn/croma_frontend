import { SelectionField } from "../metamodelo/extensions/SelectionField";
import type { FormularioCroma } from "./FormularioCroma";

export class CampoSeleccionCroma extends SelectionField {
    constructor(
        id: string,
        name: string,
        formulario: FormularioCroma,
        public readonly orden: number,
        public readonly textoVisible = "Campo de selección",
    ) {
        super(id, name, formulario);
    }
}
