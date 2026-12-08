import type { IFMLModel } from "../ifml/IFMLModel";
import type { VisualCroma } from "./VisualCroma";

export class ProyectoCroma {
    public readonly visuales: VisualCroma[] = [];

    constructor(public readonly modelo: IFMLModel) { }
}