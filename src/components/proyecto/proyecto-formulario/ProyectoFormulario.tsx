"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { LuAlignLeft, LuArrowRight, LuFolder, LuPlus } from "react-icons/lu";
import { CampoFormulario } from "@/components/formulario/campo-formulario/CampoFormulario";
import { SelectorPortadaProyecto } from "@/components/proyecto/selector-portada-proyecto/SelectorPortadaProyecto";
import { BotonFormulario } from "@/components/formulario/boton-formulario/BotonFormulario";
import { useProyectoBorradorStore } from "@/store/proyecto/proyecto-borrador.store";

import { useRouter } from "next/navigation";
import { crearProyecto as solicitarCreacionProyecto } from "@/actions/proyecto/crear-proyecto";
import { toast } from "@/components/ui/toast";
import { MAX_DESCRIPCION_PROYECTO, MAX_NOMBRE_PROYECTO } from "@/lib/limites-proyecto";

interface ProyectoFormularioDatos {
    nombre: string;
    descripcion: string;
}

export const ProyectoFormulario = () => {

    const router = useRouter();
    const creacionEnCurso = useRef(false);

    const limpiarBorrador = useProyectoBorradorStore(
        (estado) => estado.limpiarBorrador
    );

    const borrador = useProyectoBorradorStore((estado) => estado.borrador);
    const actualizarBorrador = useProyectoBorradorStore(
        (estado) => estado.actualizarBorrador
    );

    const { register, handleSubmit, control, setError, formState: { errors, isSubmitting } } = useForm<ProyectoFormularioDatos>({
        mode: "all",
        defaultValues: { nombre: borrador.nombre, descripcion: borrador.descripcion },
    });
    const [nombre, descripcion] = useWatch({ control, name: ["nombre", "descripcion"] });
    const [avisoPortada, setAvisoPortada] = useState("");

    const onSubmit = async (datos: ProyectoFormularioDatos) => {
        if (creacionEnCurso.current) return;
        creacionEnCurso.current = true;

        try {
            const archivoPortada =
                useProyectoBorradorStore.getState().borrador.portada;

            const resultado = await solicitarCreacionProyecto({
                nombre: datos.nombre,
                descripcion: datos.descripcion,
                portada: archivoPortada ?? undefined,
            });

            if (resultado.ok) {
                limpiarBorrador();
                router.replace(`/proyecto/${resultado.proyecto.id}`);

                toast.add({
                    title: resultado.mensaje,
                    type: "success",
                });

                return;
            }

            const errorNombre = resultado.errores.nombre?.[0];
            const errorDescripcion = resultado.errores.descripcion?.[0];
            const errorPortada = resultado.errores.portada?.[0];

            if (errorNombre) {
                setError("nombre", { type: "server", message: errorNombre });
            }

            if (errorDescripcion) {
                setError("descripcion", { type: "server", message: errorDescripcion });
            }

            if (errorPortada) {
                setAvisoPortada(errorPortada);
            }

            if (!errorNombre && !errorDescripcion && !errorPortada) {
                toast.add({
                    title: resultado.mensaje
                        || "No se pudo crear el proyecto. Inténtalo de nuevo.",
                    type: "error",
                });
            }
        } catch {
            toast.add({
                title: "No se pudo completar la solicitud. Inténtalo de nuevo.",
                type: "error",
            });
        } finally {
            creacionEnCurso.current = false;
        }
    };

    return (
        <main className="mx-auto max-w-ancho-pagina [padding:var(--croma-relleno-2xl)_clamp(var(--croma-relleno-xl),var(--croma-relleno-pagina-fluido),var(--croma-relleno-4xl))_var(--croma-relleno-6xl)] [animation:fadeIn_var(--croma-duracion-normal)_var(--croma-curva)] max-celular:px-relleno-lg max-celular:pb-relleno-4xl">
            <div className="mb-margen-lg flex flex-wrap items-center justify-center gap-separacion-xl">
                <h1 id="crear-proyecto-titulo" className="my-margen-sm inline-flex items-center gap-separacion-sm estilo-titulo-2xl tracking-titulo">
                    <LuPlus aria-hidden="true" className="size-icono-xl text-principal" />
                    Crear proyecto
                </h1>
            </div>
            <section aria-labelledby="crear-proyecto-titulo" className="grid [grid-template-columns:minmax(0,var(--croma-ancho-formulario-amplio))] justify-center">

                <form noValidate
                    onSubmit={(evento) => {
                        void handleSubmit(onSubmit)(evento);
                    }}
                    aria-busy={isSubmitting} className="rounded-tarjeta border border-borde bg-superficie p-relleno-2xl max-celular:p-relleno-xl">
                    <div>
                        <div>
                            <CampoFormulario
                                id="nombre-proyecto"
                                {...register("nombre", {
                                    validate: (valor) =>
                                        !!valor.trim() || "El nombre del proyecto es obligatorio.",
                                    onChange: (evento) => {
                                        actualizarBorrador({ nombre: evento.target.value });
                                    },
                                })}
                                etiqueta="Nombre del proyecto"
                                icono={LuFolder}
                                placeholder="Ej. Sistema de tutorías"
                                required
                                maxLength={MAX_NOMBRE_PROYECTO}
                                contador={nombre.length}
                                error={errors.nombre?.message}
                                aviso={nombre.length === MAX_NOMBRE_PROYECTO ? `Alcanzaste el máximo de ${MAX_NOMBRE_PROYECTO} caracteres.` : undefined}
                            />
                        </div>

                        <CampoFormulario
                            id="descripcion-proyecto"
                            {...register("descripcion", {
                                onChange: (evento) => {
                                    actualizarBorrador({ descripcion: evento.target.value });
                                },
                            })}
                            etiqueta="Descripción"
                            icono={LuAlignLeft}
                            placeholder="¿Para qué sirve la aplicación y a quién está dirigida?"
                            multilinea
                            maxLength={MAX_DESCRIPCION_PROYECTO}
                            contador={descripcion.length}
                            error={errors.descripcion?.message}
                            aviso={descripcion.length === MAX_DESCRIPCION_PROYECTO ? `Alcanzaste el máximo de ${MAX_DESCRIPCION_PROYECTO} caracteres.` : undefined}
                        />

                        <SelectorPortadaProyecto
                            id="portada-proyecto"
                            modo="crear"
                            portada={borrador.portada}
                            avisoServidor={avisoPortada}
                            onCambiar={(portada) => {
                                setAvisoPortada("");
                                actualizarBorrador({ portada });
                            }}
                        />
                    </div>

                    <div className="mt-margen-sm flex justify-end gap-separacion-sm border-t border-t-borde pt-relleno-lg">
                        <Link href="/proyectos" className="boton boton-secundario">Cancelar</Link>
                        <BotonFormulario
                            anchoCompleto={false}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Creando proyecto…" : "Crear proyecto"}
                            <LuArrowRight aria-hidden="true" className="size-icono-lg" />
                        </BotonFormulario>
                    </div>
                </form>
            </section>
        </main>
    );
};
