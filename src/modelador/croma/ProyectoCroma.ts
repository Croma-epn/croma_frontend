import type { IFMLModel } from "../metamodelo/core/IFMLModel";
import type { VisualCroma } from "./VisualCroma";

export class ProyectoCroma {
    public readonly visuales: VisualCroma[] = [];

    constructor(public readonly modelo: IFMLModel) { }
}