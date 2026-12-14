import { OnSubmitEvent } from "../metamodelo/extensions/OnSubmitEvent";
import type { FormularioCroma } from "./FormularioCroma";

export class BotonEnvioCroma extends OnSubmitEvent {
    constructor(
        id: string,
        name: string,
        formulario: FormularioCroma,
        public readonly orden: number,
        public readonly textoVisible = "Botón",
    ) {
        super(id, name, formulario);
    }
}
