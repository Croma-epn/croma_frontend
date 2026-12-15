import type { Node } from "@xyflow/react";
import type { TipoControlCroma } from "@/modelador/croma/agregarControl";

export interface ControlEnLienzo {
    id: string;
    nombre?: string;
    nombreTecnico: string;
    texto: string;
    tipo: TipoControlCroma | "envio";
}

export interface FormularioEnLienzo {
    id: string;
    nombreTecnico: string;
    texto: string;
    tipo: "formulario";
    controles: ControlEnLienzo[];
}

export type ElementoEnLienzo = FormularioEnLienzo | ControlEnLienzo;

// Definición de tipo para un nodo de pantalla en el modelador
// Usamos type y no interface para mantener la consistencia con la definición de Node de React Flow
export type NodoPantalla = Node<
    {
        codigo: string;
        nombre: string;
        nombreTecnico: string;
        elementos?: ElementoEnLienzo[];
        elementoSeleccionadoId?: string;
        // Al utilizar Node de React Flow, también incorporamos su estructura: 
        // id, type, position y selected, entre otras propiedades.
    },
    "pantalla" // Tipo de nodo para una pantalla
>;
