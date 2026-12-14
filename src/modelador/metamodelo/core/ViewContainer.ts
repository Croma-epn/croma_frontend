import { ViewElement } from "./ViewElement";

export class ViewContainer extends ViewElement {
    readonly viewElements: ViewElement[] = [];

    isDefault = false;
    isXOR = false;
    isLandmark = false;
}