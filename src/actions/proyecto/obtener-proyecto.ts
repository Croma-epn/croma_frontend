import { api } from "@/lib/api";

export async function obtenerProyecto(
    id: string,
    signal: AbortSignal,
): Promise<"encontrado" | "no-encontrado" | "error"> {
    if (!/^[1-9]\d*$/.test(id)) return "no-encontrado";

    try {
        const respuesta = await api(`/proyectos/${id}/`, {
            cache: "no-store",
            signal,
        });

        if (respuesta.status === 404) return "no-encontrado";
        return respuesta.ok ? "encontrado" : "error";
    } catch {
        return "error";
    }
}