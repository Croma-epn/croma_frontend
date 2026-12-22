"use client";

import { createContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import type { EstadoGuardado } from "@/components/modelador/guardado/BotonGuardar";

interface ProyectoAbierto {
    id: string;
    nombre: string;
    actualizado_en: string;
    estadoGuardado: EstadoGuardado;
    onGuardar?: () => void;
}

export const ProyectoAbiertoContexto = createContext<{
    proyectoAbierto: ProyectoAbierto | null;
    setProyectoAbierto: Dispatch<SetStateAction<ProyectoAbierto | null>>;
} | null>(null);

export function ProveedorProyectoAbierto({ children }: { children: ReactNode }) {
    const [proyectoAbierto, setProyectoAbierto] = useState<ProyectoAbierto | null>(null);

    return (
        <ProyectoAbiertoContexto.Provider value={{ proyectoAbierto, setProyectoAbierto }}>
            {children}
        </ProyectoAbiertoContexto.Provider>
    );
}
