"use client";

import type { NodoPantalla } from "@/interfaces/modelador/elementos/pantalla";
import type { OnNodesChange } from "@xyflow/react";
import { Lienzo } from "./lienzo/Lienzo";
import { PanelHerramientas } from "./panel-herramientas/PanelHerramientas";
import { useRef, useState } from "react";
import { agregarControl, type TipoControlCroma } from "@/modelador/croma/agregarControl";
import { proyectarPantalla } from "@/modelador/presentacion/proyectarPantalla";
import { PantallaCroma } from "@/modelador/croma/PantallaCroma";
import { ProyectoCroma } from "@/modelador/croma/ProyectoCroma";
import { VisualCroma } from "@/modelador/croma/VisualCroma";
import { DomainModel } from "@/modelador/metamodelo/core/DomainModel";
import { IFMLModel } from "@/modelador/metamodelo/core/IFMLModel";
import { InteractionFlowModel } from "@/modelador/metamodelo/core/InteractionFlowModel";
import { toast } from "../ui/toast";
import { tokenNumero, tokenPx } from "@/lib/tokens";
import { PanelPropiedades } from "./panel-propiedades/PanelPropiedades";
import { obtenerFilasPropiedades } from "@/modelador/presentacion/obtenerFilasPropiedades";

export const Modelador = ({ nombreProyecto }: { nombreProyecto: string }) => {

    const actualizarPantallas: OnNodesChange<NodoPantalla> = (cambios) => {
        setPantallas((actuales) => cambios.applyTo(actuales));
    };

    const [herramientasAbiertas, setHerramientasAbiertas] = useState(true);

    const [propiedadesAbiertas, setPropiedadesAbiertas] = useState(true);

    const [pantallas, setPantallas] = useState<NodoPantalla[]>([]);

    const proyectoActual = useRef<ProyectoCroma | null>(null);
    const agregarPantalla = (posicion?: NodoPantalla["position"]) => {
        if (!proyectoActual.current) {
            proyectoActual.current = new ProyectoCroma(
                new IFMLModel(
                    crypto.randomUUID(),
                    nombreProyecto,
                    new InteractionFlowModel(crypto.randomUUID(), nombreProyecto),
                    new DomainModel(crypto.randomUUID()),
                ),
            );
        }

        const proyecto = proyectoActual.current;
        const modeloInterfaz = proyecto.modelo.interactionFlowModel;
        const indice = modeloInterfaz.interactionFlowModelElements.length;
        const numero = indice + 1;
        const columnas = tokenNumero("lienzo-columnas");
        // React Flow ubica el nodo por su centro.
        const posicionFinal = posicion ?? {
            x: tokenPx("lienzo-origen-x") + (indice % columnas) * (tokenPx("nodo-ancho") + tokenPx("lienzo-separacion-pantallas")) + tokenPx("nodo-ancho") / 2,
            y: tokenPx("lienzo-origen-y") + Math.floor(indice / columnas) * tokenPx("lienzo-paso-vertical") + tokenPx("nodo-alto-min") / 2,
        };

        const pantalla = new PantallaCroma(
            crypto.randomUUID(),
            `Pantalla${numero}`,
            `VC-${String(numero).padStart(2, "0")}`,
            `Nueva pantalla ${numero}`,
        );
        pantalla.interactionFlowModel = modeloInterfaz;
        modeloInterfaz.interactionFlowModelElements.push(pantalla);
        proyecto.visuales.push(new VisualCroma(pantalla, posicionFinal));

        const nuevaPantalla: NodoPantalla = {
            id: pantalla.id,
            type: "pantalla",
            position: posicionFinal,
            data: {
                codigo: pantalla.codigo,
                nombre: pantalla.nombreNegocio,
                nombreTecnico: pantalla.name,
            },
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
        const proyecto = proyectoActual.current;
        if (!proyecto) return;

        const resultado = agregarControl(proyecto, tipo, pantallaId, formularioId);
        if (!resultado.ok) return;
        const elementos = proyectarPantalla(resultado.pantalla, proyecto.visuales);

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
        agregarControlEnDestino(tipo, pantallaSeleccionada.id, tipo === "contenido" ? undefined : formulario?.id);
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
