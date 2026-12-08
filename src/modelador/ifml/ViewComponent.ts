import { ViewElement } from "./ViewElement";
import type { ViewComponentPart } from "./ViewComponentPart";

export class ViewComponent extends ViewElement {
    public readonly viewComponentParts: ViewComponentPart[] = [];
}