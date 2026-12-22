import { api } from "@/lib/api";

export type ResultadoObtenerProyecto =
    | {
        estado: "encontrado";
        nombre: string;
        xml: string;
        actualizado_en: string;
    }
    | { estado: "no-encontrado" | "error" };

export async function obtenerProyecto(
    id: string,
    signal: AbortSignal,
): Promise<ResultadoObtenerProyecto> {
    if (!/^[1-9]\d*$/.test(id)) return { estado: "no-encontrado" };

    try {
        const respuesta = await api(`/proyectos/${id}/`, {
            cache: "no-store",
            signal,
        });

        if (respuesta.status === 404) return { estado: "no-encontrado" };
        if (!respuesta.ok) return { estado: "error" };

        const datos: unknown = await respuesta.json();
        if (
            typeof datos !== "object" || datos === null ||
            !("nombre" in datos) || typeof datos.nombre !== "string" ||
            !datos.nombre.trim() ||
            !("xml" in datos) || typeof datos.xml !== "string" ||
            !datos.xml.trim() ||
            !("actualizado_en" in datos) || typeof datos.actualizado_en !== "string" ||
            !datos.actualizado_en.trim()
        ) {
            return { estado: "error" };
        }

        return {
            estado: "encontrado",
            nombre: datos.nombre,
            xml: datos.xml,
            actualizado_en: datos.actualizado_en,
        };
    } catch {
        return { estado: "error" };
    }
}
