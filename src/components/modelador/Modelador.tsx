"use client";

import type { NodoPantalla } from "@/interfaces/modelador/elementos/pantalla";
import type { OnNodesChange } from "@xyflow/react";
import { Lienzo } from "./lienzo/Lienzo";
import { PanelHerramientas } from "./panel-herramientas/PanelHerramientas";
import { useState } from "react";
import { toast } from "../ui/toast";
import { tokenNumero, tokenPx } from "@/lib/tokens";

export const Modelador = () => {

    const actualizarPantallas: OnNodesChange<NodoPantalla> = (cambios) => {
        setPantallas((actuales) => cambios.applyTo(actuales));
    };

    const [herramientasAbiertas, setHerramientasAbiertas] = useState(true);

    const [pantallas, setPantallas] = useState<NodoPantalla[]>([]);

    const agregarPantalla = (posicion?: NodoPantalla["position"]) => {
        setPantallas((actuales) => {
            const numero = actuales.length + 1; // Determina el número de la nueva pantalla basado en la cantidad actual

            const nuevaPantalla: NodoPantalla = {
                id: `pantalla-${numero}`,
                type: "pantalla",
                // Siguiente celda de la cuadrícula del prototipo (tokens lienzo-*). Con nodeOrigin [0.5, 0.5] la posición es el centro, por eso se suma media pantalla.
                position: posicion ?? {
                    x: tokenPx("lienzo-origen-x") + ((numero - 1) % tokenNumero("lienzo-columnas")) * (tokenPx("dominio-pantalla-ancho") + tokenPx("lienzo-separacion-pantallas")) + tokenPx("dominio-pantalla-ancho") / 2,
                    y: tokenPx("lienzo-origen-y") + Math.floor((numero - 1) / tokenNumero("lienzo-columnas")) * tokenPx("lienzo-paso-vertical") + tokenPx("dominio-pantalla-alto-min") / 2,
                },
                data: {
                    codigo: `VC-${String(numero).padStart(2, "0")}`, // Código de la pantalla con formato VC-01, VC-02, etc
                    nombre: `Nueva pantalla ${numero}`, // Nombre de la pantalla
                },
                selected: true, // Marcar la nueva pantalla como seleccionada
            };

            return [
                ...actuales.map((pantalla) => ({
                    ...pantalla,
                    selected: false, // Las pantallas existentes se deseleccionan al agregar una nueva
                })),
                nuevaPantalla,
            ];
        });

        // Mostrar un toast de éxito al agregar la pantalla
        toast.add({
            title: "Pantalla agregada al lienzo.",
            type: "success",
        });
    };

    return (
        <main className="relative [height:calc(100vh_-_var(--croma-alto-encabezado))] min-h-alto-espacio-trabajo-min overflow-hidden [animation:fadeIn_var(--croma-duracion-normal)_var(--croma-curva)]">
            <PanelHerramientas
                abierto={herramientasAbiertas}
                onAlternar={() => setHerramientasAbiertas((actual) => !actual)}
                onAgregarPantalla={() => agregarPantalla()}
            />

            <section
                aria-label="Lienzo de modelado"
                className="h-full w-full"
            >
                <Lienzo
                    pantallas={pantallas}
                    onAgregarPantalla={agregarPantalla}
                    onActualizarPantallas={actualizarPantallas}
                />
            </section>
        </main>
    );
};