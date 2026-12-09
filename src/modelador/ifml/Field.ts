import { ViewComponentPart } from "./ViewComponentPart";
import type { Parameter } from "./Parameter";

export abstract class Field extends ViewComponentPart implements Parameter {
    public readonly direction = "in";
}