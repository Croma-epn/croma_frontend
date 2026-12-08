"use client";

import { ReactFlow } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Grid2X2, Smartphone } from "lucide-react";

import type {
    NodeProps,
    OnNodesChange,
    ReactFlowInstance,
} from "@xyflow/react";
import type { NodoPantalla } from "@/interfaces/modelador/elementos/pantalla";
import type { DragEvent } from "react";
import { Pantalla } from "@/components/modelador/elementos/Pantalla";
import { useRef } from "react";
import { CentradoLienzo } from "../centrado-lienzo/CentradoLienzo";


// PantallaNodo recibe la selección de React Flow y la pasa al componente visual
const PantallaNodo = ({ data, selected }: NodeProps<NodoPantalla>) => {
    return (
        <Pantalla
            codigo={data.codigo}
            nombre={data.nombre}
            seleccionada={selected}
            formularios={data.formularios}
            elementoSeleccionadoId={selected ? data.elementoSeleccionadoId : undefined}
        />
    );
};

const tiposDeNodo = {
    pantalla: PantallaNodo,
};

interface LienzoProps {
    pantallas: NodoPantalla[];
    onAgregarPantalla: (posicion: NodoPantalla["position"]) => void;
    onActualizarPantallas: OnNodesChange<NodoPantalla>;
    onSeleccionar: (pantallaId?: string, elementoId?: string) => void;
}

export const Lienzo = ({
    pantallas,
    onAgregarPantalla,
    onActualizarPantallas,
    onSeleccionar,
}: LienzoProps) => {

    const instanciaReactFlow =
        useRef<ReactFlowInstance<NodoPantalla> | null>(null);

    const permitirSoltar = (evento: DragEvent<HTMLDivElement>) => {
        if (
            !evento.dataTransfer.types.includes(
                "application/x-croma-elemento",
            )
        ) {
            return;
        }

        evento.preventDefault();
        evento.dataTransfer.dropEffect = "copy";
    };

    const soltarElemento = (evento: DragEvent<HTMLDivElement>) => {
        evento.preventDefault();

        const tipo = evento.dataTransfer.getData(
            "application/x-croma-elemento",
        );

        if (tipo !== "pantalla" || !instanciaReactFlow.current) {
            return;
        }

        const posicion = instanciaReactFlow.current.screenToFlowPosition({
            x: evento.clientX,
            y: evento.clientY,
        });

        onAgregarPantalla(posicion);
    };

    const contenedorLienzo = useRef<HTMLDivElement | null>(null);
    const nuevoElementoId = pantallas[pantallas.length - 1]?.id;

    return (
        <div
            className="relative h-full w-full bg-fondo [background-image:radial-gradient(var(--croma-color-lienzo-punto)_var(--croma-lienzo-punto),transparent_var(--croma-lienzo-punto))] [background-size:var(--croma-lienzo-cuadricula)_var(--croma-lienzo-cuadricula)]"
            onDragOver={permitirSoltar}
            onDrop={soltarElemento}
            ref={contenedorLienzo}
        >
            <ReactFlow<NodoPantalla>
                nodeOrigin={[0.5, 0.5]}
                onInit={(instancia) => {
                    instanciaReactFlow.current = instancia;
                }}
                onNodesChange={onActualizarPantallas}
                onNodeClick={(evento, nodo) => {
                    const elemento = evento.target instanceof Element
                        ? evento.target.closest<HTMLElement>("[data-elemento-id]")
                        : null;
                    onSeleccionar(nodo.id, elemento?.dataset.elementoId);
                }}
                onPaneClick={() => onSeleccionar()}
                forceColorMode="light"
                nodes={pantallas}
                nodeTypes={tiposDeNodo}
                nodesFocusable={false}
                deleteKeyCode={null}
                edges={[]}
                nodesDraggable={false}
                nodesConnectable={false}
                elementsSelectable={false}
                panOnDrag={false}
                panOnScroll={false}
                zoomOnScroll={false}
                zoomOnPinch={false}
                zoomOnDoubleClick={false}
                panActivationKeyCode={null}
                zoomActivationKeyCode={null}
            >
                <CentradoLienzo
                    nuevoElementoId={nuevoElementoId}
                    contenedor={contenedorLienzo}
                />
            </ReactFlow>

            {/* Mensaje cuando no hay elementos en el lienzo */}
            {pantallas.length === 0 && (
                <div className="pointer-events-none absolute top-1/2 left-1/2 [width:min(var(--croma-ancho-lienzo-vacio),var(--croma-ancho-lienzo-vacio-max))] -translate-1/2 text-center">
                    <div className="mx-auto mt-0 mb-margen-lg grid size-caja-xl place-items-center rounded-modal bg-principal-suave text-principal">
                        <Smartphone aria-hidden="true" className="size-icono-xl" />
                    </div>
                    <h1 className="mx-0 mt-0 mb-margen-sm estilo-titulo-lg text-texto">
                        Tu modelo empieza aquí
                    </h1>
                    <p className="m-0 estilo-parrafo-sm text-texto-secundario">
                        Haz clic o arrastra «Pantalla» desde «Herramientas» para colocar la primera pantalla.
                    </p>
                </div>
            )}

            <div className="pointer-events-none absolute right-margen-flotante bottom-[calc(var(--croma-margen-flotante)_+_var(--croma-margen-xs))] z-3 flex items-center gap-separacion-sm estilo-cuerpo-sm text-texto-secundario">
                <Grid2X2 aria-hidden="true" className="size-icono-lg" />
                {/* Contador de elementos en el lienzo */}
                <span>
                    Lienzo de modelado · {pantallas.length}{" "}
                    {pantallas.length === 1 ? "elemento" : "elementos"}
                </span>
            </div>
        </div>
    );
};
