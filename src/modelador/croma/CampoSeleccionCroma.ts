import { SelectionField } from "../ifml/SelectionField";
import type { FormularioCroma } from "./FormularioCroma";

export class CampoSeleccionCroma extends SelectionField {
    constructor(
        id: string,
        name: string,
        formulario: FormularioCroma,
        public readonly textoVisible = "Campo de selección",
    ) {
        super(id, name, formulario);
    }
}
