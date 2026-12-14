import type { InteractionFlowElement } from "../metamodelo/core/InteractionFlowElement";
import { ViewComponent } from "../metamodelo/core/ViewComponent";
import { BotonCroma } from "./BotonCroma";
import { BotonEnvioCroma } from "./BotonEnvioCroma";
import { CampoSeleccionCroma } from "./CampoSeleccionCroma";
import { CampoTextoCroma } from "./CampoTextoCroma";
import { ContenidoCroma } from "./ContenidoCroma";
import { FormularioCroma } from "./FormularioCroma";
import { PantallaCroma } from "./PantallaCroma";
import type { ProyectoCroma } from "./ProyectoCroma";
import { VisualCroma } from "./VisualCroma";

const prefijos = {
    texto: "txt",
    seleccion: "sel",
    boton: "btn",
    contenido: "cnt",
};

export type TipoControlCroma = keyof typeof prefijos;
export const tiposControlCroma = Object.keys(prefijos) as TipoControlCroma[];

function primerNumeroLibre(nombres: Set<string>, prefijo: string) {
    let numero = 1;
    while (nombres.has(`${prefijo}${numero}`)) numero++;
    return numero;
}

function siguienteOrden(proyecto: ProyectoCroma, elementos: InteractionFlowElement[]) {
    const hermanos = new Set(elementos);
    let ultimoOrden = 0;
    for (const { elemento, datos } of proyecto.visuales) {
        if (hermanos.has(elemento) && "orden" in datos) {
            ultimoOrden = Math.max(ultimoOrden, datos.orden);
        }
    }
    return ultimoOrden + 1;
}

export function agregarControl(
    proyecto: ProyectoCroma,
    tipo: TipoControlCroma,
    pantallaId: string,
    formularioId?: string,
) {
    const pantalla = proyecto.modelo.interactionFlowModel.interactionFlowModelElements.find(
        (elemento): elemento is PantallaCroma =>
            elemento instanceof PantallaCroma && elemento.id === pantallaId,
    );
    if (!pantalla) return { ok: false, motivo: "pantalla-inexistente" } as const;

    const formulario = pantalla.viewElements.find(
        (elemento): elemento is FormularioCroma =>
            elemento instanceof FormularioCroma && elemento.id === formularioId,
    );
    if (formularioId !== undefined && !formulario) {
        return { ok: false, motivo: "formulario-inexistente" } as const;
    }
    if (tipo === "contenido" && formulario) {
        return { ok: false, motivo: "contenido-en-formulario" } as const;
    }

    const elementosPantalla = [...pantalla.viewElements, ...pantalla.viewElementEvents];
    const nombres = new Set(elementosPantalla.flatMap<InteractionFlowElement>((elemento) =>
        elemento instanceof ViewComponent
            ? [elemento, ...elemento.viewComponentParts, ...elemento.viewElementEvents]
            : [elemento],
    ).map((elemento) => elemento.name.toLowerCase()));
    const prefijo = prefijos[tipo];
    const nombre = `${prefijo}${primerNumeroLibre(nombres, prefijo)}`;
    const id = crypto.randomUUID();

    if (tipo === "contenido") {
        const control = new ContenidoCroma(id, nombre, pantalla);
        const orden = siguienteOrden(proyecto, elementosPantalla);
        pantalla.viewElements.push(control);
        proyecto.visuales.push(new VisualCroma(control, { orden }));
        return { ok: true, pantalla, control, formulario, formularioNuevo: false } as const;
    }

    if (tipo === "boton") {
        const control = formulario
            ? new BotonEnvioCroma(id, nombre, formulario)
            : new BotonCroma(id, nombre, pantalla);
        const orden = siguienteOrden(proyecto, formulario
            ? [...formulario.viewComponentParts, ...formulario.viewElementEvents]
            : elementosPantalla);
        control.viewElement.viewElementEvents.push(control);
        proyecto.visuales.push(new VisualCroma(control, { orden }));
        return { ok: true, pantalla, control, formulario, formularioNuevo: false } as const;
    }

    const numeroFormulario = primerNumeroLibre(nombres, "frm");
    const destino = formulario ?? new FormularioCroma(
        crypto.randomUUID(),
        `frm${numeroFormulario}`,
        pantalla,
        `Formulario ${numeroFormulario}`,
    );
    const control = tipo === "texto"
        ? new CampoTextoCroma(id, nombre, destino)
        : new CampoSeleccionCroma(id, nombre, destino);
    const orden = siguienteOrden(proyecto, [...destino.viewComponentParts, ...destino.viewElementEvents]);
    destino.viewComponentParts.push(control);
    if (!formulario) {
        const ordenFormulario = siguienteOrden(proyecto, elementosPantalla);
        pantalla.viewElements.push(destino);
        proyecto.visuales.push(new VisualCroma(destino, { orden: ordenFormulario }));
    }
    proyecto.visuales.push(new VisualCroma(control, { orden }));
    return { ok: true, pantalla, control, formulario: destino, formularioNuevo: !formulario } as const;
}
