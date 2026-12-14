import { Window } from "../extensions/Window";
import type { Visual } from "./Visual";

export class Pantalla extends Window {
    constructor(
        id: string,
        name: string,
        public readonly nombreTecnico: string,
        public visual: Visual,
    ) {
        super(id, name);
    }
}