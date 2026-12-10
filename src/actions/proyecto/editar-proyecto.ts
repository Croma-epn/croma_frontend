import type { RespuestaErrorApi } from "@/interfaces/autenticacion/autenticacion";
import type { Proyecto } from "@/interfaces/proyecto/proyecto";
import { api } from "@/lib/api";
import { esProyectoApi } from "./listar-proyectos";

interface CambiosProyecto {
    nombre?: string;
    descripcion?: string;
    portada?: File | null;
}

type ResultadoEditarProyecto =
    | { ok: true; proyecto: Proyecto }
    | ({ ok: false } & RespuestaErrorApi);

function esObjeto(valor: unknown): valor is Record<string, unknown> {
    return typeof valor === "object" && valor !== null && !Array.isArray(valor);
}

export async function editarProyecto(
    id: number,
    cambios: CambiosProyecto,
): Promise<ResultadoEditarProyecto> {
    const formulario = new FormData();

    if (cambios.nombre !== undefined) {
        formulario.append("nombre", cambios.nombre);
    }

    if (cambios.descripcion !== undefined) {
        formulario.append("descripcion", cambios.descripcion);
    }

    if (cambios.portada === null) {
        formulario.append("quitar_portada", "true");
    } else if (cambios.portada) {
        formulario.append("portada", cambios.portada);
    }

    let respuesta: Response;
    try {
        respuesta = await api(`/proyectos/${id}/`, {
            method: "PATCH",
            body: formulario,
        });
    } catch {
        return {
            ok: false,
            mensaje: "No se pudo conectar con el servidor. Inténtalo de nuevo.",
            errores: {},
        };
    }

    const cuerpo: unknown = await respuesta.json().catch(() => null);

    if (!respuesta.ok) {
        const errores: RespuestaErrorApi["errores"] = {};

        if (esObjeto(cuerpo) && esObjeto(cuerpo.errores)) {
            for (const [campo, mensajes] of Object.entries(cuerpo.errores)) {
                if (Array.isArray(mensajes)) {
                    errores[campo] = mensajes.filter(
                        (mensaje): mensaje is string => typeof mensaje === "string",
                    );
                }
            }
        }

        return {
            ok: false,
            mensaje: esObjeto(cuerpo) && typeof cuerpo.mensaje === "string"
                ? cuerpo.mensaje
                : "No se pudo actualizar el proyecto. Inténtalo de nuevo.",
            errores,
        };
    }

    if (!esProyectoApi(cuerpo) || cuerpo.id !== id) {
        return {
            ok: false,
            mensaje: "El servidor respondió con datos inesperados. Recarga Mis proyectos para verificar los cambios.",
            errores: {},
        };
    }

    return {
        ok: true,
        proyecto: {
            id: cuerpo.id,
            nombre: cuerpo.nombre,
            descripcion: cuerpo.descripcion,
            portada: cuerpo.portada,
            actualizado_en: cuerpo.actualizado_en,
            cantidad_pantallas: cuerpo.num_pantallas,
        },
    };
}