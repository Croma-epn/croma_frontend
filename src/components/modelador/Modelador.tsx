"use client";

import type { NodoPantalla } from "@/interfaces/modelador/elementos/pantalla";
import type { OnNodesChange } from "@xyflow/react";
import { Lienzo } from "./lienzo/Lienzo";
import { PanelHerramientas } from "./panel-herramientas/PanelHerramientas";
import { useRef, useState } from "react";
import { agregarControl } from "@/modelador/croma/agregarControl";
import { CampoTextoCroma } from "@/modelador/croma/CampoTextoCroma";
import { PantallaCroma } from "@/modelador/croma/PantallaCroma";
import { ProyectoCroma } from "@/modelador/croma/ProyectoCroma";
import { VisualCroma } from "@/modelador/croma/VisualCroma";
import { DomainModel } from "@/modelador/ifml/DomainModel";
import { IFMLModel } from "@/modelador/ifml/IFMLModel";
import { InteractionFlowModel } from "@/modelador/ifml/InteractionFlowModel";
import { toast } from "../ui/toast";
import { tokenNumero, tokenPx } from "@/lib/tokens";

export const Modelador = () => {

    const actualizarPantallas: OnNodesChange<NodoPantalla> = (cambios) => {
        setPantallas((actuales) => cambios.applyTo(actuales));
    };

    const [herramientasAbiertas, setHerramientasAbiertas] = useState(true);

    const [pantallas, setPantallas] = useState<NodoPantalla[]>([]);

    const proyectoActual = useRef<ProyectoCroma | null>(null);
    const agregarPantalla = (posicion?: NodoPantalla["position"]) => {
        if (!proyectoActual.current) {
            const nombre = "Sistema de tutorías";
            proyectoActual.current = new ProyectoCroma(
                new IFMLModel(
                    crypto.randomUUID(),
                    nombre,
                    new InteractionFlowModel(crypto.randomUUID(), nombre),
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

    const agregarCampoTextoEnPantalla = (pantallaId: string, formularioId?: string) => {
        const proyecto = proyectoActual.current;
        if (!proyecto) return;

        const resultado = agregarControl(proyecto, "texto", pantallaId, formularioId);
        if (!resultado.ok || !resultado.formulario) return;
        const { control: campo, formulario, formularioNuevo } = resultado;

        const formularioEnLienzo = {
            id: formulario.id,
            texto: formulario.textoVisible,
            campos: formulario.viewComponentParts
                .filter((parte) => parte instanceof CampoTextoCroma)
                .map((parte) => ({ id: parte.id, texto: parte.textoVisible })),
        };

        setPantallas((actuales) => actuales.map((nodo) => nodo.id === pantallaId
            ? {
                ...nodo,
                data: {
                    ...nodo.data,
                    formularios: formularioNuevo
                        ? [...(nodo.data.formularios ?? []), formularioEnLienzo]
                        : nodo.data.formularios?.map((actual) =>
                            actual.id === formularioEnLienzo.id ? formularioEnLienzo : actual,
                        ),
                    elementoSeleccionadoId: campo.id,
                },
            }
            : nodo,
        ));
    };

    const agregarCampoTexto = () => {
        const pantallaSeleccionada = pantallas.find((pantalla) => pantalla.selected);
        if (!pantallaSeleccionada) {
            toast.add({
                title: "Selecciona una pantalla para agregarle el componente, o arrástralo sobre ella.",
                type: "info",
            });
            return;
        }

        const elementoId = pantallaSeleccionada.data.elementoSeleccionadoId;
        const formulario = pantallaSeleccionada.data.formularios?.find((actual) =>
            actual.id === elementoId || actual.campos.some((campo) => campo.id === elementoId),
        );
        agregarCampoTextoEnPantalla(pantallaSeleccionada.id, formulario?.id);
    };

    return (
        <main className="relative [height:calc(100vh_-_var(--croma-alto-encabezado))] min-h-alto-espacio-trabajo-min overflow-hidden [animation:fadeIn_var(--croma-duracion-normal)_var(--croma-curva)]">
            <PanelHerramientas
                abierto={herramientasAbiertas}
                onAlternar={() => setHerramientasAbiertas((actual) => !actual)}
                onAgregarPantalla={() => agregarPantalla()}
                onAgregarCampoTexto={agregarCampoTexto}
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
                />
            </section>
        </main>
    );
};
