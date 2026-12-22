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
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { CentradoLienzo } from "../centrado-lienzo/CentradoLienzo";
import type { TipoControlCroma } from "@/modelador/croma/agregarControl";
import { obtenerControlArrastrado } from "@/modelador/interaccion/arrastreControl";
import { toast } from "@/components/ui/toast";

const DestinoArrastreContexto = createContext<string | undefined>(undefined);
const avisoFueraDePantalla = "Suelta el componente dentro de una pantalla.";
const avisoParrafoEnFormulario = "Coloca el párrafo directamente en la pantalla.";

function obtenerDestinoControl(objetivo: EventTarget, tipo: TipoControlCroma) {
    const elemento = objetivo instanceof Element ? objetivo : null;
    const pantallaId = elemento?.closest<HTMLElement>("[data-pantalla-id]")?.dataset.pantallaId;
    const formularioId = elemento?.closest<HTMLElement>("[data-formulario-id]")?.dataset.formularioId;

    if (!pantallaId) return { aviso: avisoFueraDePantalla } as const;
    if (tipo === "parrafo" && formularioId) {
        return { aviso: avisoParrafoEnFormulario } as const;
    }
    return { pantallaId, formularioId } as const;
}

// PantallaNodo recibe la selección de React Flow y la pasa al componente visual
const PantallaNodo = ({ id, data, selected }: NodeProps<NodoPantalla>) => {
    const destinoArrastreId = useContext(DestinoArrastreContexto);
    return (
        <Pantalla
            id={id}
            codigo={data.codigo}
            nombre={data.nombre}
            seleccionada={selected}
            elementos={data.elementos}
            elementoSeleccionadoId={selected ? data.elementoSeleccionadoId : undefined}
            destinoArrastreId={destinoArrastreId}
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
    onSoltarControl: (tipo: TipoControlCroma, pantallaId: string, formularioId?: string) => void;
}

export const Lienzo = ({
    pantallas,
    onAgregarPantalla,
    onActualizarPantallas,
    onSeleccionar,
    onSoltarControl,
}: LienzoProps) => {

    const instanciaReactFlow =
        useRef<ReactFlowInstance<NodoPantalla> | null>(null);

    const [destinoArrastreId, setDestinoArrastreId] = useState<string>();
    const avisoArrastre = useRef<string | undefined>(undefined);
    const contenedorLienzo = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const actualizarFueraDelLienzo = (evento: globalThis.DragEvent) => {
            if (evento.target instanceof Node && !contenedorLienzo.current?.contains(evento.target)) {
                avisoArrastre.current = undefined;
                setDestinoArrastreId(undefined);
            }
        };
        const finalizarArrastre = () => {
            // Un destino prohibido puede terminar sin drop. El último dragover conserva el motivo.
            if (avisoArrastre.current) {
                toast.add({ title: avisoArrastre.current, type: "info" });
            }
            avisoArrastre.current = undefined;
            setDestinoArrastreId(undefined);
        };
        window.addEventListener("dragover", actualizarFueraDelLienzo, true);
        window.addEventListener("dragend", finalizarArrastre, true);
        return () => {
            window.removeEventListener("dragover", actualizarFueraDelLienzo, true);
            window.removeEventListener("dragend", finalizarArrastre, true);
        };
    }, []);

    const permitirSoltar = (evento: DragEvent<HTMLDivElement>) => {
        const control = obtenerControlArrastrado(evento.dataTransfer);
        if (control) {
            evento.preventDefault();
            const destino = obtenerDestinoControl(evento.target, control);
            if ("aviso" in destino) {
                avisoArrastre.current = destino.aviso;
                setDestinoArrastreId(undefined);
                evento.dataTransfer.dropEffect = "none";
            } else {
                avisoArrastre.current = undefined;
                setDestinoArrastreId(destino.formularioId ?? destino.pantallaId);
                evento.dataTransfer.dropEffect = "copy";
            }
            return;
        }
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

    const limpiarAlSalir = (evento: DragEvent<HTMLDivElement>) => {
        if (evento.relatedTarget instanceof Node && evento.currentTarget.contains(evento.relatedTarget)) return;
        setDestinoArrastreId(undefined);
    };

    const soltarElemento = (evento: DragEvent<HTMLDivElement>) => {
        const control = obtenerControlArrastrado(evento.dataTransfer);
        if (control) {
            evento.preventDefault();
            avisoArrastre.current = undefined;
            setDestinoArrastreId(undefined);
            const destino = obtenerDestinoControl(evento.target, control);
            if ("aviso" in destino) {
                toast.add({ title: destino.aviso, type: "info" });
            } else {
                onSoltarControl(control, destino.pantallaId, destino.formularioId);
            }
            return;
        }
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

    const nuevoElementoId = pantallas[pantallas.length - 1]?.id;

    return (
        <div
            className="relative h-full w-full bg-fondo [background-image:radial-gradient(var(--croma-color-lienzo-punto)_var(--croma-lienzo-punto),transparent_var(--croma-lienzo-punto))] [background-size:var(--croma-lienzo-cuadricula)_var(--croma-lienzo-cuadricula)]"
            onDragOver={permitirSoltar}
            onDragLeave={limpiarAlSalir}
            onDrop={soltarElemento}
            ref={contenedorLienzo}
        >
            <DestinoArrastreContexto.Provider value={destinoArrastreId}>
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
            </DestinoArrastreContexto.Provider>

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
