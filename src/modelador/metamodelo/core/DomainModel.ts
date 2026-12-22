import { NamedElement } from "./NamedElement";

export class DomainModel extends NamedElement {
    readonly domainElements: readonly [] = [];

    constructor(id: string, name: string = "Dominio") {
        super(id, name);
    }
}