import { Form } from "../metamodelo/extensions/Form";

export class FormularioCroma extends Form {
    constructor(
        id: string,
        name: string,
        public readonly orden: number,
        public readonly textoVisible: string,
    ) {
        super(id, name);
    }
}
