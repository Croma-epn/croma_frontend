import type { InteractionFlowElement } from "../metamodelo/core/InteractionFlowElement";

type DatosVisuales =
    | { x: number; y: number }
    | { orden: number };

export class VisualCroma {
    constructor(
        public readonly elemento: InteractionFlowElement,
        public readonly datos: DatosVisuales,
    ) { }
}