import type { ControlEnLienzo, ElementoEnLienzo } from "@/interfaces/modelador/elementos/pantalla";
import { BotonCroma } from "@/modelador/croma/BotonCroma";
import { BotonEnvioCroma } from "@/modelador/croma/BotonEnvioCroma";
import { CampoSeleccionCroma } from "@/modelador/croma/CampoSeleccionCroma";
import { CampoTextoCroma } from "@/modelador/croma/CampoTextoCroma";
import { FormularioCroma } from "@/modelador/croma/FormularioCroma";
import type { InteractionFlowElement } from "@/modelador/metamodelo/core/InteractionFlowElement";
import type { Pantalla } from "../metamodelo/croma/Pantalla";
import { Parrafo } from "../metamodelo/croma/Parrafo";
import { parrafoAControl } from "../adaptadores/reactflow/parrafoAControl";

type ControlCroma = BotonCroma | BotonEnvioCroma | CampoSeleccionCroma | CampoTextoCroma;

function esControl(elemento: InteractionFlowElement): elemento is ControlCroma {
    return elemento instanceof BotonCroma || elemento instanceof BotonEnvioCroma ||
        elemento instanceof CampoSeleccionCroma || elemento instanceof CampoTextoCroma;
}

function proyectarControl(control: ControlCroma): ControlEnLienzo {
    let tipo: ControlEnLienzo["tipo"] = "boton";
    if (control instanceof CampoTextoCroma) tipo = "texto";
    else if (control instanceof CampoSeleccionCroma) tipo = "seleccion";
    else if (control instanceof BotonEnvioCroma) tipo = "envio";
    return { id: control.id, nombreTecnico: control.name, texto: control.textoVisible, tipo };
}

function compararOrden(a: ControlCroma | FormularioCroma, b: ControlCroma | FormularioCroma) {
    return a.orden - b.orden;
}

export function proyectarPantalla(pantalla: Pantalla): ElementoEnLienzo[] {
    const elementos = pantalla.viewElements
        .filter((elemento) => elemento instanceof Parrafo || elemento instanceof FormularioCroma)
        .map<ElementoEnLienzo>((elemento) => {
            if (elemento instanceof Parrafo) return parrafoAControl(elemento);
            const partes: InteractionFlowElement[] = [
                ...elemento.viewComponentParts,
                ...elemento.viewElementEvents,
            ];
            return {
                id: elemento.id,
                nombreTecnico: elemento.name,
                texto: elemento.textoVisible,
                tipo: "formulario",
                controles: partes.filter(esControl).sort(compararOrden).map(proyectarControl),
            };
        });

    const botones = pantalla.viewElementEvents
        .filter((evento) => evento instanceof BotonCroma)
        .sort(compararOrden);
    for (const boton of botones) {
        elementos.splice(boton.orden - 1, 0, proyectarControl(boton));
    }
    return elementos;
}
