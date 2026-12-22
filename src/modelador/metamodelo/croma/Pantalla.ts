import { Window } from "../extensions/Window";
import type { Visual } from "./Visual";

export class Pantalla extends Window {
    constructor(
        id: string,
        name: string,
        public readonly nombreNegocio: string,
        public readonly codigo: string,
        public visual: Visual,
    ) {
        super(id, name);
    }
}
