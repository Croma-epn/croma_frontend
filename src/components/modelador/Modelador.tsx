"use client";

import type { NodoPantalla } from "@/interfaces/modelador/elementos/pantalla";
import type { OnNodesChange } from "@xyflow/react";
import { Lienzo } from "./lienzo/Lienzo";
import { PanelHerramientas } from "./panel-herramientas/PanelHerramientas";
import { useCallback, useEffect, useRef, useState } from "react";
import { agregarControl, type TipoControlCroma } from "@/modelador/croma/agregarControl";
import { proyectarPantalla } from "@/modelador/presentacion/proyectarPantalla";
import { DomainModel } from "@/modelador/metamodelo/core/DomainModel";
import { IFMLModel } from "@/modelador/metamodelo/core/IFMLModel";
import { InteractionFlowModel } from "@/modelador/metamodelo/core/InteractionFlowModel";
import { toast } from "../ui/toast";
import { tokenNumero, tokenPx } from "@/lib/tokens";
import { PanelPropiedades } from "./panel-propiedades/PanelPropiedades";
import { obtenerFilasPropiedades } from "@/modelador/presentacion/obtenerFilasPropiedades";
import { Pantalla } from "@/modelador/metamodelo/croma/Pantalla";
import { Visual } from "@/modelador/metamodelo/croma/Visual";
import { pantallaANodo } from "@/modelador/adaptadores/reactflow/pantallaANodo";
import { deserializarIFMLModel } from "@/modelador/xml/deserializadores/deserializarIFMLModel";
import { modeloANodos } from "@/modelador/adaptadores/reactflow/modeloANodos";
import { serializarIFMLModel } from "@/modelador/xml/serializadores/serializarIFMLModel";

interface ModeladorProps {
    nombreProyecto: string;
    xmlInicial?: string;
}

function crearModeloInicial(
    nombreProyecto: string,
    xmlInicial?: string,
): IFMLModel {
    if (xmlInicial !== undefined) {
        return deserializarIFMLModel(xmlInicial);
    }

    return new IFMLModel(
        `m-${crypto.randomUUID()}`,
        nombreProyecto,
        new InteractionFlowModel(
            `ifm-${crypto.randomUUID()}`,
            "Interacción",
        ),
        new DomainModel(`dm-${crypto.randomUUID()}`),
    );
}

export const Modelador = ({
    nombreProyecto,
    xmlInicial,
}: ModeladorProps) => {

    const actualizarPantallas: OnNodesChange<NodoPantalla> = (cambios) => {
        setPantallas((actuales) => cambios.applyTo(actuales));
    };

    const [herramientasAbiertas, setHerramientasAbiertas] = useState(true);

    const [propiedadesAbiertas, setPropiedadesAbiertas] = useState(true);

    const [modeloInicial] = useState(() =>
        crearModeloInicial(nombreProyecto, xmlInicial)
    );

    const modeloActual = useRef<IFMLModel>(modeloInicial);

    const [pantallas, setPantallas] = useState<NodoPantalla[]>(() =>
        modeloANodos(modeloInicial)
    );

    const guardarModelo = useCallback(() => {
        try {
            const xml = serializarIFMLModel(modeloActual.current);

            console.log("XML del modelo actual:");
            console.log(xml);
        } catch (error) {
            console.error("Error al generar el XML:", error);
        }
    }, []);

    useEffect(() => {
        const manejarTeclado = (evento: KeyboardEvent) => {
            const esGuardar =
                (evento.ctrlKey || evento.metaKey) &&
                !evento.shiftKey &&
                !evento.altKey &&
                evento.key.toLowerCase() === "s";

            if (!esGuardar) return;

            evento.preventDefault();

            if (evento.repeat) return;

            guardarModelo();
        };

        window.addEventListener("keydown", manejarTeclado);

        return () => {
            window.removeEventListener("keydown", manejarTeclado);
        };
    }, [guardarModelo]);

    const agregarPantalla = (posicion?: NodoPantalla["position"]) => {
        const modeloInterfaz = modeloActual.current.interactionFlowModel;
        const indice = modeloInterfaz.interactionFlowModelElements.length;
        const codigos = new Set(modeloInterfaz.interactionFlowModelElements
            .filter((elemento) => elemento instanceof Pantalla)
            .map((pantalla) => pantalla.codigo));
        let numero = indice + 1;
        const codigoPantalla = (n: number) => `VC-${String(n).padStart(2, "0")}`;
        while (codigos.has(codigoPantalla(numero))) numero++;
        const columnas = tokenNumero("lienzo-columnas");
        // React Flow ubica el nodo por su centro.
        const posicionFinal = posicion ?? {
            x: tokenPx("lienzo-origen-x") + (indice % columnas) * (tokenPx("nodo-ancho") + tokenPx("lienzo-separacion-pantallas")) + tokenPx("nodo-ancho") / 2,
            y: tokenPx("lienzo-origen-y") + Math.floor(indice / columnas) * tokenPx("lienzo-paso-vertical") + tokenPx("nodo-alto-min") / 2,
        };

        const pantalla = new Pantalla(
            `id-${crypto.randomUUID()}`,
            `Pantalla${numero}`,
            `Nueva pantalla ${numero}`,
            codigoPantalla(numero),
            new Visual(posicionFinal.x, posicionFinal.y),
        );

        modeloInterfaz.interactionFlowModelElements.push(pantalla);

        const nuevaPantalla: NodoPantalla = {
            ...pantallaANodo(pantalla),
            selected: true,
        };

        setPantallas((actuales) => [
            ...actuales.map((nodo) => ({ ...nodo, selected: false })),
            nuevaPantalla,
        ]);

        // Mostrar un toast de éxito al agregar la pantalla
        toast.add({
            title: "Pantalla agregada al lienzo.",
            type: "success",
        });
    };

    const seleccionarElemento = (pantallaId?: string, elementoId?: string) => {
        setPantallas((actuales) => actuales.map((nodo) => ({
            ...nodo,
            selected: nodo.id === pantallaId,
            data: {
                ...nodo.data,
                elementoSeleccionadoId: nodo.id === pantallaId ? elementoId : undefined,
            },
        })));
    };

    const agregarControlEnDestino = (tipo: TipoControlCroma, pantallaId: string, formularioId?: string) => {
        const modelo = modeloActual.current;

        const resultado = agregarControl(modelo, tipo, pantallaId, formularioId);
        if (!resultado.ok) return;
        const elementos = proyectarPantalla(resultado.pantalla);

        setPantallas((actuales) => actuales.map((nodo) => nodo.id === pantallaId
            ? {
                ...nodo,
                selected: true,
                data: {
                    ...nodo.data,
                    elementos,
                    elementoSeleccionadoId: resultado.control.id,
                },
            }
            : nodo.selected ? { ...nodo, selected: false } : nodo,
        ));
    };

    const agregarControlPorClic = (tipo: TipoControlCroma) => {
        const pantallaSeleccionada = pantallas.find((pantalla) => pantalla.selected);
        if (!pantallaSeleccionada) {
            toast.add({
                title: "Selecciona una pantalla para agregarle el componente, o arrástralo sobre ella.",
                type: "info",
            });
            return;
        }

        const elementoId = pantallaSeleccionada.data.elementoSeleccionadoId;
        const formulario = pantallaSeleccionada.data.elementos?.find((actual) =>
            actual.tipo === "formulario" &&
            (actual.id === elementoId || actual.controles.some((control) => control.id === elementoId)),
        );
        agregarControlEnDestino(tipo, pantallaSeleccionada.id, tipo === "parrafo" ? undefined : formulario?.id);
    };

    const pantallaSeleccionada = pantallas.find((nodo) => nodo.selected);
    const filasPropiedades = obtenerFilasPropiedades(pantallaSeleccionada);

    return (
        <main className="relative [height:calc(100vh_-_var(--croma-alto-encabezado))] min-h-alto-espacio-trabajo-min overflow-hidden [animation:fadeIn_var(--croma-duracion-normal)_var(--croma-curva)]">
            <PanelHerramientas
                abierto={herramientasAbiertas}
                onAlternar={() => setHerramientasAbiertas((actual) => !actual)}
                onAgregarPantalla={() => agregarPantalla()}
                onAgregarControl={agregarControlPorClic}
            />

            <section
                aria-label="Lienzo de modelado"
                className="h-full w-full"
            >
                <Lienzo
                    pantallas={pantallas}
                    onAgregarPantalla={agregarPantalla}
                    onActualizarPantallas={actualizarPantallas}
                    onSeleccionar={seleccionarElemento}
                    onSoltarControl={agregarControlEnDestino}
                />
            </section>

            <PanelPropiedades
                abierto={propiedadesAbiertas}
                onAlternar={() => setPropiedadesAbiertas((actual) => !actual)}
                filas={filasPropiedades}
            />
        </main>
    );
};
