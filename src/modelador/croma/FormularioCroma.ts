import { Pantalla } from "../metamodelo/croma/Pantalla";
import { Form } from "../metamodelo/extensions/Form";

export class FormularioCroma extends Form {
    constructor(
        id: string,
        name: string,
        pantalla: Pantalla,
        public readonly orden: number,
        public readonly textoVisible: string,
    ) {
        super(id, name);
        this.viewContainer = pantalla;
    }
}
