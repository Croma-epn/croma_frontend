import type { NodoPantalla } from "@/interfaces/modelador/elementos/pantalla";
import type { IFMLModel } from "../../metamodelo/core/IFMLModel";
import { Pantalla } from "../../metamodelo/croma/Pantalla";
import { pantallaANodo } from "./pantallaANodo";

export function modeloANodos(modelo: IFMLModel): NodoPantalla[] {
    const elementos = modelo.interactionFlowModel.interactionFlowModelElements;

    return elementos
        .filter(elemento => elemento instanceof Pantalla)
        .map(pantallaANodo);
}