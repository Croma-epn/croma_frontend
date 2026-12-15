import { api } from "@/lib/api";

export type ResultadoGuardarModelo =
    | {
        estado: "guardado";
        actualizado_en: string;
    }
    | {
        estado: "modelo-demasiado-grande";
    }
    | {
        estado: "error";
    };

export async function guardarModelo(
    idProyecto: string,
    xml: string,
): Promise<ResultadoGuardarModelo> {
    try {
        const respuesta = await api(
            `/proyectos/${idProyecto}/modelo/`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/xml",
                },
                body: xml,
            },
        );

        if (respuesta.status === 413) {
            return { estado: "modelo-demasiado-grande" };
        }

        if (!respuesta.ok) {
            return { estado: "error" };
        }

        const datos: unknown = await respuesta.json();

        if (
            typeof datos !== "object" ||
            datos === null ||
            !("actualizado_en" in datos) ||
            typeof datos.actualizado_en !== "string" ||
            !datos.actualizado_en.trim()
        ) {
            return { estado: "error" };
        }

        return {
            estado: "guardado",
            actualizado_en: datos.actualizado_en,
        };
    } catch {
        return { estado: "error" };
    }
}