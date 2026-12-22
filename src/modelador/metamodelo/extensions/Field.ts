import { Parameter } from "../core/Parameter";
import { ViewComponentPart } from "../core/ViewComponentPart";

export abstract class Field extends ViewComponentPart implements Parameter {
    public readonly direction = "in";
}