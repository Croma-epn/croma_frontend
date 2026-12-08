import { Window } from "../ifml/Window";

export class PantallaCroma extends Window {
    constructor(
        id: string,
        name: string,
        public readonly codigo: string,
        public readonly nombreNegocio: string,
    ) {
        super(id, name);
    }
}