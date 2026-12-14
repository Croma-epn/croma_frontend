import type { ControlEnLienzo, ElementoEnLienzo } from "@/interfaces/modelador/elementos/pantalla";
import { BotonCroma } from "@/modelador/croma/BotonCroma";
import { BotonEnvioCroma } from "@/modelador/croma/BotonEnvioCroma";
import { CampoSeleccionCroma } from "@/modelador/croma/CampoSeleccionCroma";
import { CampoTextoCroma } from "@/modelador/croma/CampoTextoCroma";
import { ContenidoCroma } from "@/modelador/croma/ContenidoCroma";
import { FormularioCroma } from "@/modelador/croma/FormularioCroma";
import type { PantallaCroma } from "@/modelador/croma/PantallaCroma";
import type { VisualCroma } from "@/modelador/croma/VisualCroma";
import type { InteractionFlowElement } from "@/modelador/metamodelo/core/InteractionFlowElement";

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

export function proyectarPantalla(pantalla: PantallaCroma, visuales: VisualCroma[]): ElementoEnLienzo[] {
    const ordenes = new Map<InteractionFlowElement, number>();
    for (const { elemento, datos } of visuales) {
        if ("orden" in datos) ordenes.set(elemento, datos.orden);
    }

    const compararOrden = (a: InteractionFlowElement, b: InteractionFlowElement) =>
        (ordenes.get(a) ?? 0) - (ordenes.get(b) ?? 0);

    return [...pantalla.viewElements, ...pantalla.viewElementEvents]
        .sort(compararOrden)
        .flatMap<ElementoEnLienzo>((elemento) => {
            if (elemento instanceof FormularioCroma) {
                return [{
                    id: elemento.id,
                    nombreTecnico: elemento.name,
                    texto: elemento.textoVisible,
                    tipo: "formulario",
                    controles: [...elemento.viewComponentParts, ...elemento.viewElementEvents]
                        .sort(compararOrden)
                        .flatMap((parte) => esControl(parte) ? [proyectarControl(parte)] : []),
                }];
            }
            return esControl(elemento) ? [proyectarControl(elemento)] : [];
        });
}
