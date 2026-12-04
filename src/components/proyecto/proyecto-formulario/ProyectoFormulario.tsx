"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { useForm, useWatch } from "react-hook-form";
import { LuAlignLeft, LuArrowRight, LuFolder, LuImage, LuInfo, LuPlus } from "react-icons/lu";
import { CampoFormulario } from "@/components/formulario/campo-formulario/CampoFormulario";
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
    const [portada, setPortada] = useState<{ archivo: File; url: string } | null>(null);
    const [avisoPortada, setAvisoPortada] = useState("");
    const selectorPortada = useRef<HTMLInputElement>(null);
    const seleccionActual = useRef(0);

    useEffect(() => () => { seleccionActual.current += 1; }, []);

    useEffect(() => {
        if (!portada) return;
        return () => URL.revokeObjectURL(portada.url);
    }, [portada]);

    // Carga la portada del borrador al montar el componente, si existe.
    useEffect(() => {
        const archivo = useProyectoBorradorStore.getState().borrador.portada;

        if (!archivo) return;

        const url = URL.createObjectURL(archivo); // Crea un objeto URL para la imagen de portada
        const imagen = new window.Image(); // Crea un objeto de imagen para verificar si se puede cargar correctamente

        imagen.onload = () => {
            setPortada({ archivo, url });
        };

        imagen.src = url; // Asigna la URL al objeto de imagen para iniciar la carga

        return () => {
            imagen.onload = null;
            URL.revokeObjectURL(url);
        };
    }, []);

    const seleccionarPortada = async (evento: ChangeEvent<HTMLInputElement>) => {
        const archivo = evento.target.files?.[0];
        if (!archivo) return;
        // Permite volver a elegir el mismo archivo después de quitarlo o reemplazarlo.
        evento.target.value = "";
        const seleccion = ++seleccionActual.current;
        const advertir = (mensaje: string) => {
            setAvisoPortada(portada ? "Archivo inválido, se mantiene la portada actual." : mensaje);
        };
        const formatos: Record<string, string> = { jpg: "image/jpeg", png: "image/png", webp: "image/webp" };
        const extension = archivo.name.split(".").pop()?.toLowerCase() ?? "";
        const avisoTipo = "El archivo debe ser una imagen. El proyecto se creará sin portada.";

        if (!formatos[extension] || archivo.type !== formatos[extension]) {
            advertir(avisoTipo);
            return;
        }
        if (archivo.size > 4 * 1024 * 1024) {
            advertir("La imagen supera los 4 MB. Usa una más ligera. El proyecto se creará sin portada.");
            return;
        }

        try {
            // Comprueba que el contenido pueda leerse como imagen, incluso si fue renombrado.
            const imagen = await createImageBitmap(archivo);
            imagen.close();
        } catch {
            if (seleccion === seleccionActual.current) advertir(avisoTipo);
            return;
        }
        if (seleccion !== seleccionActual.current) return;

        setPortada({ archivo, url: URL.createObjectURL(archivo) });
        actualizarBorrador({ portada: archivo });
        setAvisoPortada("");
    };

    const quitarPortada = () => {
        seleccionActual.current += 1;
        setPortada(null);
        actualizarBorrador({ portada: null }); // Actualiza el borrador para reflejar que no hay portada
        setAvisoPortada("");

        if (selectorPortada.current) {
            selectorPortada.current.value = "";
        }
    };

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

                        <div className="mb-margen-2xs grid gap-separacion-sm">
                            <label htmlFor="portada-proyecto" className="inline-flex items-center gap-separacion-sm estilo-etiqueta-sm text-texto-fuerte">
                                <LuImage aria-hidden="true" className="size-icono-sm shrink-0 text-principal" />
                                Imagen de portada <span className="font-semi text-texto-secundario">(opcional)</span>
                            </label>
                            <div className="mt-margen-xs flex items-center gap-separacion-lg">
                                <div className="relative grid h-(--croma-portada-vista-alto) w-(--croma-portada-vista-ancho) flex-none place-items-center overflow-hidden rounded-control border border-dashed border-borde-campo bg-fondo text-texto-tenue">
                                    {portada ? (
                                        <Image src={portada.url} alt={`Vista previa de la portada: ${portada.archivo.name}`} fill unoptimized className="object-cover" />
                                    ) : (
                                        <span role="img" aria-label="Sin imagen de portada">
                                            <LuImage aria-hidden="true" className="size-icono-xl" />
                                        </span>
                                    )}
                                </div>
                                <div className="flex flex-col items-start gap-separacion-sm">
                                    <input ref={selectorPortada} id="portada-proyecto" name="portada" type="file" accept=".jpg,.png,.webp" onChange={seleccionarPortada} aria-describedby={`portada-ayuda${avisoPortada ? ' portada-advertencia' : ''}`} className="peer sr-only" />
                                    <label htmlFor="portada-proyecto" className="boton boton-secundario boton-sm peer-focus-visible:[outline:var(--croma-foco-ancho)_solid_var(--croma-color-foco)] peer-focus-visible:[outline-offset:var(--croma-foco-separacion)]">
                                        Subir imagen
                                    </label>
                                    <p id="portada-ayuda" className="estilo-cuerpo-sm text-texto-secundario">JPG, PNG o WebP · máx. 4 MB</p>
                                    {portada && (
                                        <button type="button" onClick={quitarPortada} className="boton-texto">
                                            Quitar imagen
                                        </button>
                                    )}
                                </div>
                            </div>
                            {/* Siempre presente, como en el prototipo: se despliega al aparecer el aviso y vacía no ocupa espacio */}
                            <p id="portada-advertencia" role="status" className={`flex items-start gap-separacion-sm overflow-hidden rounded-sm border-solid border-advertencia-borde bg-advertencia-fondo px-relleno-sm estilo-advertencia-sm text-advertencia-texto [transition:max-height_var(--croma-duracion-normal)_var(--croma-curva),opacity_var(--croma-duracion-normal)_var(--croma-curva),margin-top_var(--croma-duracion-normal)_var(--croma-curva),padding_var(--croma-duracion-normal)_var(--croma-curva),border-width_var(--croma-duracion-normal)_var(--croma-curva)] motion-reduce:transition-none ${avisoPortada ? "mt-margen-2xs max-h-alto-advertencia-max border py-relleno-sm opacity-100" : "-mt-margen-sm max-h-0 border-0 py-0 opacity-0"}`}>
                                {avisoPortada && <>
                                    <LuInfo aria-hidden="true" className="mt-(--croma-ajuste-optico) size-icono-sm text-advertencia-icono" />
                                    <span>{avisoPortada}</span>
                                </>}
                            </p>
                            {/* Línea reservada para el error, como en los demás campos */}
                            <span aria-hidden="true" className="min-h-alto-mensaje" />
                        </div>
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
