import type { ControlEnLienzo, ElementoEnLienzo } from "@/interfaces/modelador/elementos/pantalla";
import { BotonCroma } from "@/modelador/croma/BotonCroma";
import { BotonEnvioCroma } from "@/modelador/croma/BotonEnvioCroma";
import { CampoSeleccionCroma } from "@/modelador/croma/CampoSeleccionCroma";
import { CampoTextoCroma } from "@/modelador/croma/CampoTextoCroma";
import { ContenidoCroma } from "@/modelador/croma/ContenidoCroma";
import { FormularioCroma } from "@/modelador/croma/FormularioCroma";
import type { InteractionFlowElement } from "@/modelador/metamodelo/core/InteractionFlowElement";
import type { Pantalla } from "../metamodelo/croma/Pantalla";

type ControlCroma = BotonCroma | BotonEnvioCroma | CampoSeleccionCroma | CampoTextoCroma | ContenidoCroma;

function esControl(elemento: InteractionFlowElement): elemento is ControlCroma {
    return elemento instanceof BotonCroma || elemento instanceof BotonEnvioCroma ||
        elemento instanceof CampoSeleccionCroma || elemento instanceof CampoTextoCroma ||
        elemento instanceof ContenidoCroma;
}

function proyectarControl(control: ControlCroma): ControlEnLienzo {
    let tipo: ControlEnLienzo["tipo"] = "contenido";
    if (control instanceof CampoTextoCroma) tipo = "texto";
    else if (control instanceof CampoSeleccionCroma) tipo = "seleccion";
    else if (control instanceof BotonEnvioCroma) tipo = "envio";
    else if (control instanceof BotonCroma) tipo = "boton";
    return { id: control.id, nombreTecnico: control.name, texto: control.textoVisible, tipo };
}

function compararOrden(a: ControlCroma | FormularioCroma, b: ControlCroma | FormularioCroma) {
    return a.orden - b.orden;
}

export function proyectarPantalla(pantalla: Pantalla): ElementoEnLienzo[] {
    const elementos: InteractionFlowElement[] = [...pantalla.viewElements, ...pantalla.viewElementEvents];
    return elementos
        .filter((elemento): elemento is ControlCroma | FormularioCroma =>
            elemento instanceof FormularioCroma || esControl(elemento))
        .sort(compararOrden)
        .map<ElementoEnLienzo>((elemento) => {
            if (elemento instanceof FormularioCroma) {
                const partes: InteractionFlowElement[] = [
                    ...elemento.viewComponentParts,
                    ...elemento.viewElementEvents,
                ];
                return {
                    id: elemento.id,
                    nombreTecnico: elemento.name,
                    texto: elemento.textoVisible,
                    tipo: "formulario",
                    controles: partes
                        .filter(esControl)
                        .sort(compararOrden)
                        .map(proyectarControl),
                };
            }
            return proyectarControl(elemento);
        });
}
