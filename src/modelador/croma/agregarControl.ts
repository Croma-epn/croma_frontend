import type { InteractionFlowElement } from "../metamodelo/core/InteractionFlowElement";
import { ViewComponent } from "../metamodelo/core/ViewComponent";
import { Pantalla } from "../metamodelo/croma/Pantalla";
import { BotonCroma } from "./BotonCroma";
import { BotonEnvioCroma } from "./BotonEnvioCroma";
import { CampoSeleccionCroma } from "./CampoSeleccionCroma";
import { CampoTextoCroma } from "./CampoTextoCroma";
import { Parrafo } from "../metamodelo/croma/Parrafo";
import { FormularioCroma } from "./FormularioCroma";
import type { IFMLModel } from "../metamodelo/core/IFMLModel";

const prefijos = {
    texto: "txt",
    seleccion: "sel",
    boton: "btn",
    parrafo: "p",
};

export type TipoControlCroma = keyof typeof prefijos;
export const tiposControlCroma = Object.keys(prefijos) as TipoControlCroma[];

function primerNumeroLibre(nombres: Set<string>, prefijo: string) {
    let numero = 1;
    while (nombres.has(`${prefijo}${numero}`)) numero++;
    return numero;
}

function crearParrafo(modelo: IFMLModel): Parrafo {
    const interaccion = modelo.interactionFlowModel;
    const nombres = new Set<string>();
    for (const elemento of interaccion.interactionFlowModelElements) {
        if (!(elemento instanceof Pantalla)) continue;
        for (const hijo of elemento.viewElements) {
            if (hijo instanceof Parrafo) nombres.add(hijo.name.toLowerCase());
        }
    }

    const numero = primerNumeroLibre(nombres, prefijos.parrafo.toLowerCase());
    return new Parrafo(`id-${crypto.randomUUID()}`, `${prefijos.parrafo}${numero}`);
}

function siguienteOrden(elementos: InteractionFlowElement[]) {
    let ultimo = elementos.length;
    for (const elemento of elementos) {
        if ("orden" in elemento && typeof elemento.orden === "number") {
            ultimo = Math.max(ultimo, elemento.orden);
        }
    }
    return ultimo + 1;
}

export function agregarControl(
    modelo: IFMLModel,
    tipo: TipoControlCroma,
    pantallaId: string,
    formularioId?: string,
) {
    const pantalla = modelo.interactionFlowModel.interactionFlowModelElements.find(
        (elemento): elemento is Pantalla =>
            elemento instanceof Pantalla && elemento.id === pantallaId,
    );
    if (!pantalla) return { ok: false, motivo: "pantalla-inexistente" } as const;

    const formulario = pantalla.viewElements.find(
        (elemento): elemento is FormularioCroma =>
            elemento instanceof FormularioCroma && elemento.id === formularioId,
    );
    if (formularioId !== undefined && !formulario) {
        return { ok: false, motivo: "formulario-inexistente" } as const;
    }
    if (tipo === "parrafo") {
        if (formulario) return { ok: false, motivo: "parrafo-en-formulario" } as const;
        const control = crearParrafo(modelo);
        pantalla.viewElements.push(control);
        return { ok: true, pantalla, control, formulario, formularioNuevo: false } as const;
    }

    const elementosPantalla = [...pantalla.viewElements, ...pantalla.viewElementEvents];
    const nombres = new Set(elementosPantalla.flatMap<InteractionFlowElement>((elemento) =>
        elemento instanceof ViewComponent
            ? [elemento, ...elemento.viewComponentParts, ...elemento.viewElementEvents]
            : [elemento],
    ).map((elemento) => elemento.name.toLowerCase()));
    const prefijo = prefijos[tipo];
    const nombre = `${prefijo}${primerNumeroLibre(nombres, prefijo)}`;
    const id = `id-${crypto.randomUUID()}`;

    if (tipo === "boton") {
        const orden = siguienteOrden(formulario
            ? [...formulario.viewComponentParts, ...formulario.viewElementEvents]
            : elementosPantalla);
        const control = formulario
            ? new BotonEnvioCroma(id, nombre, orden)
            : new BotonCroma(id, nombre, orden);
        const propietario = formulario ?? pantalla;
        propietario.viewElementEvents.push(control);
        return { ok: true, pantalla, control, formulario, formularioNuevo: false } as const;
    }

    const numeroFormulario = primerNumeroLibre(nombres, "frm");
    const destino = formulario ?? new FormularioCroma(
        `id-${crypto.randomUUID()}`,
        `frm${numeroFormulario}`,
        siguienteOrden(elementosPantalla),
        `Formulario ${numeroFormulario}`,
    );
    const orden = siguienteOrden([...destino.viewComponentParts, ...destino.viewElementEvents]);
    const control = tipo === "texto"
        ? new CampoTextoCroma(id, nombre, orden)
        : new CampoSeleccionCroma(id, nombre, orden);
    destino.viewComponentParts.push(control);
    if (!formulario) {
        pantalla.viewElements.push(destino);
    }
    return { ok: true, pantalla, control, formulario: destino, formularioNuevo: !formulario } as const;
}
