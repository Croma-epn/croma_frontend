import { RectangleHorizontal, SquareChevronDown, TextCursorInput, Type } from "lucide-react";
import type { TipoControlCroma } from "@/modelador/croma/agregarControl";

export const herramientasControl = {
    texto: { icono: TextCursorInput, nombre: "Campo de texto", descripcion: "Para escribir un dato" },
    seleccion: { icono: SquareChevronDown, nombre: "Campo de selección", descripcion: "Desplegable, opciones o casillas" },
    boton: { icono: RectangleHorizontal, nombre: "Botón", descripcion: "Botón o enlace: dispara una acción" },
    contenido: { icono: Type, nombre: "Contenido", descripcion: "Título, párrafo, etiqueta, imagen o dato" },
} satisfies Record<TipoControlCroma, object>;

export const tiposHerramienta = Object.keys(herramientasControl) as TipoControlCroma[];
