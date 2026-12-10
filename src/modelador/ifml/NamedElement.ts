import { Element } from "./Element";

export abstract class NamedElement extends Element {
    protected constructor(id: string, public readonly name: string) {
        super(id);
    }
}