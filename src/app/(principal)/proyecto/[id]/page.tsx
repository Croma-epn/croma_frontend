"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useContext, useEffect, useState } from "react";
import { obtenerProyecto, type ResultadoObtenerProyecto } from "@/actions/proyecto/obtener-proyecto";
import { Modelador } from "@/components/modelador/Modelador";
import { ProyectoAbiertoContexto } from "@/components/proyecto/proyecto-abierto/ProveedorProyectoAbierto";

export default function ProyectoPagina() {
    const { id } = useParams<{ id: string }>();

    return <LienzoProyecto key={id} id={id} />;
}

function LienzoProyecto({ id }: { id: string }) {
    const [resultado, setResultado] = useState<ResultadoObtenerProyecto | null>(null);
    const setProyectoAbierto = useContext(ProyectoAbiertoContexto)?.setProyectoAbierto;

    useEffect(() => {
        const controlador = new AbortController();

        void obtenerProyecto(id, controlador.signal).then((detalle) => {
            if (controlador.signal.aborted) return;

            setResultado(detalle);
            if (detalle.estado === "encontrado") {
                setProyectoAbierto?.({
                    id,
                    nombre: detalle.nombre,
                    actualizado_en: detalle.actualizado_en,
                    estadoGuardado: "sin-cambios",
                });
            }
        });

        return () => {
            controlador.abort();
            setProyectoAbierto?.((actual) => actual?.id === id ? null : actual);
        };
    }, [id, setProyectoAbierto]);

    if (resultado?.estado === "encontrado") {
        return (
            <Modelador
                idProyecto={id}
                xmlInicial={resultado.xml}
            />
        );
    }

    return (
        <main className="flex flex-col items-start gap-separacion-lg p-relleno-4xl">
            {!resultado ? (
                <p role="status" className="estilo-cuerpo-sm text-texto-secundario">
                    Cargando proyecto…
                </p>
            ) : (
                <>
                    <p role="alert">
                        {resultado.estado === "no-encontrado"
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
