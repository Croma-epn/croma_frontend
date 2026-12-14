import { Form } from "../metamodelo/extensions/Form";
import type { PantallaCroma } from "./PantallaCroma";

export class FormularioCroma extends Form {
    constructor(
        id: string,
        name: string,
        pantalla: PantallaCroma,
        public readonly textoVisible: string,
    ) {
        super(id, name);
        this.viewContainer = pantalla;
    }
}