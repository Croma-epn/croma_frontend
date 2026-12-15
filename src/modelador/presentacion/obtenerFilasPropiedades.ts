import { Briefcase, ClipboardList, Code, Hash, Layers, Smartphone, Type } from "lucide-react";
import { herramientasControl } from "./controles";
import type { ElementoEnLienzo, NodoPantalla } from "@/interfaces/modelador/elementos/pantalla";

const nombresIfml = {
    formulario: "Form",
    texto: "SimpleField (del Form)",
    seleccion: "SelectionField (del Form)",
    parrafo: "ViewComponent",
    boton: "ViewElementEvent (de la pantalla)",
    envio: "OnSubmitEvent (del Form)",
} satisfies Record<ElementoEnLienzo["tipo"], string>;

function buscarElemento(elementos: ElementoEnLienzo[], id: string) {
    for (const elemento of elementos) {
        if (elemento.id === id) return elemento;
        if (elemento.tipo === "formulario") {
            const control = elemento.controles.find((actual) => actual.id === id);
            if (control) return control;
        }
    }
}

export function obtenerFilasPropiedades(pantalla: NodoPantalla | undefined) {
    if (!pantalla) return [];

    const { nombre, codigo, nombreTecnico, elementos, elementoSeleccionadoId } = pantalla.data;
    if (elementoSeleccionadoId) {
        const elemento = buscarElemento(elementos ?? [], elementoSeleccionadoId);
        if (!elemento) return [];

        const { tipo } = elemento;
        const herramienta = tipo === "formulario"
            ? { icono: ClipboardList, nombre: "Formulario" }
            : herramientasControl[tipo === "envio" ? "boton" : tipo];

        if (elemento.tipo === "parrafo") {
            return [
                { icono: herramienta.icono, etiqueta: "Tipo", valor: herramienta.nombre },
                { icono: Layers, etiqueta: "Elemento IFML", valor: nombresIfml.parrafo },
                { icono: Briefcase, etiqueta: "Nombre de negocio", valor: elemento.nombre ?? "" },
                { icono: Hash, etiqueta: "Código", valor: elemento.id },
                { icono: Code, etiqueta: "Nombre técnico", valor: elemento.nombreTecnico },
                { icono: Type, etiqueta: "Texto", valor: elemento.texto },
            ];
        }

        return [
            { icono: herramienta.icono, etiqueta: "Tipo", valor: herramienta.nombre },
            { icono: Layers, etiqueta: "IFML", valor: nombresIfml[tipo] },
            { icono: Type, etiqueta: "Texto visible", valor: elemento.texto },
            { icono: Code, etiqueta: "Nombre técnico", valor: elemento.nombreTecnico },
        ];
    }

    return [
        { icono: Smartphone, etiqueta: "Tipo", valor: "Pantalla" },
        { icono: Layers, etiqueta: "Elemento IFML", valor: "Window" },
        { icono: Briefcase, etiqueta: "Nombre de negocio", valor: nombre },
        { icono: Hash, etiqueta: "Código", valor: codigo },
        { icono: Code, etiqueta: "Nombre técnico", valor: nombreTecnico },
    ];
}
