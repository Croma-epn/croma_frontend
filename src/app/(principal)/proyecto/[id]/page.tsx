"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { obtenerProyecto } from "@/actions/proyecto/obtener-proyecto";
import { Modelador } from "@/components/modelador/Modelador";

export default function ProyectoPagina() {
    const { id } = useParams<{ id: string }>();

    return <LienzoProyecto key={id} id={id} />;
}

function LienzoProyecto({ id }: { id: string }) {
    const [estado, setEstado] = useState<
        "cargando" | "encontrado" | "no-encontrado" | "error"
    >("cargando");

    useEffect(() => {
        const controlador = new AbortController();

        void obtenerProyecto(id, controlador.signal).then((resultado) => {
            if (!controlador.signal.aborted) setEstado(resultado);
        });

        return () => controlador.abort();
    }, [id]);

    if (estado === "encontrado") return <Modelador />;

    return (
        <main className="flex flex-col items-start gap-separacion-lg p-relleno-4xl">
            {estado === "cargando" ? (
                <p role="status" className="estilo-cuerpo-sm text-texto-secundario">
                    Cargando proyecto…
                </p>
            ) : (
                <>
                    <p role="alert">
                        {estado === "no-encontrado"
                            ? "No encontramos el proyecto."
                            : "No se pudo abrir el proyecto."}
                    </p>
                    <Link href="/proyectos" className="boton boton-secundario">
                        Volver a Mis proyectos
                    </Link>
                </>
            )}
        </main>
    );
}
