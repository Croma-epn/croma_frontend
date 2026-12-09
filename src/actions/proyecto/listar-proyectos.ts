import type {
    Proyecto,
    ProyectoApi,
    RespuestaListarProyectos,
} from "@/interfaces/proyecto/proyecto";
import { api } from "@/lib/api";

export type ResultadoListarProyectos =
    | { ok: true; proyectos: Proyecto[] }
    | { ok: false; mensaje: string };

export function esProyectoApi(valor: unknown): valor is ProyectoApi {
    return typeof valor === "object" && valor !== null
        && "id" in valor && typeof valor.id === "number"
        && "nombre" in valor && typeof valor.nombre === "string"
        && "descripcion" in valor && typeof valor.descripcion === "string"
        && "portada" in valor
        && (valor.portada === null || typeof valor.portada === "string")
        && "num_pantallas" in valor && typeof valor.num_pantallas === "number"
        && "creado_en" in valor && typeof valor.creado_en === "string"
        && "actualizado_en" in valor && typeof valor.actualizado_en === "string"
        && Number.isFinite(Date.parse(valor.actualizado_en));
}

function esListado(val: unknown): val is RespuestaListarProyectos {
    return typeof val === "object" && val !== null
        && "total" in val && typeof val.total === "number"
        && "resultados" in val && typeof val.resultados === "number"
        && "proyectos" in val && Array.isArray(val.proyectos)
        && val.proyectos.every(esProyectoApi);
}

export async function listarProyectos(
    signal: AbortSignal,
): Promise<ResultadoListarProyectos> {
    const mensajePorDefecto = "No se pudieron cargar tus proyectos. Inténtalo de nuevo.";

    try {
        const respuesta = await api("/proyectos/", {
            cache: "no-store",
            signal,
        });
        const datos: unknown = await respuesta.json().catch(() => null);

        if (!respuesta.ok) {
            const mensaje = typeof datos === "object" && datos !== null
                && "mensaje" in datos && typeof datos.mensaje === "string"
                ? datos.mensaje
                : mensajePorDefecto;

            return { ok: false, mensaje };
        }

        if (!esListado(datos)) {
            return { ok: false, mensaje: "La API devolvió un listado inválido." };
        }

        return {
            ok: true,
            proyectos: datos.proyectos.map((proyecto) => ({
                id: proyecto.id,
                nombre: proyecto.nombre,
                descripcion: proyecto.descripcion,
                portada: proyecto.portada,
                actualizado_en: proyecto.actualizado_en,
                cantidad_pantallas: proyecto.num_pantallas,
            })),
        };
    } catch {
        return { ok: false, mensaje: mensajePorDefecto };
    }
}
