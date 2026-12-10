import { CampoFormulario } from "@/components/formulario/campo-formulario/CampoFormulario";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Proyecto } from "@/interfaces/proyecto/proyecto";
import { MAX_DESCRIPCION_PROYECTO, MAX_NOMBRE_PROYECTO } from "@/lib/limites-proyecto";
import { SelectorPortadaProyecto } from "@/components/proyecto/selector-portada-proyecto/SelectorPortadaProyecto";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { LuAlignLeft, LuFolder, LuX } from "react-icons/lu";
import { editarProyecto } from "@/actions/proyecto/editar-proyecto";
import { toast } from "@/components/ui/toast";

interface DialogoEditarProyectoProps {
    proyecto: Proyecto;
    abierto: boolean;
    onAbiertoChange: (abierto: boolean) => void;
    onActualizado: (proyecto: Proyecto) => void;
}

export const DialogoEditarProyecto = ({
    proyecto,
    abierto,
    onAbiertoChange,
    onActualizado,
}: DialogoEditarProyectoProps) => {
    const {
        register,
        control,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm<Pick<Proyecto, "nombre" | "descripcion">>({
        mode: "all",
        defaultValues: {
            nombre: proyecto.nombre,
            descripcion: proyecto.descripcion,
        },
    });
    const [nombre, descripcion] = useWatch({ control, name: ["nombre", "descripcion"] });

    // undefined conserva la portada guardada, null la quita y File la reemplaza.
    const [cambioPortada, setCambioPortada] = useState<File | null>();
    const portada = cambioPortada === undefined ? proyecto.portada : cambioPortada;

    const [avisoPortada, setAvisoPortada] = useState("");

    const portadaCambio = cambioPortada !== undefined
        && (cambioPortada !== null || proyecto.portada !== null);

    const hayCambios =
        nombre.trim() !== proyecto.nombre ||
        descripcion.trim() !== proyecto.descripcion ||
        portadaCambio;

    const guardarCambios = handleSubmit(async (datos) => {
        if (!hayCambios) return;

        setAvisoPortada("");

        const nuevoNombre = datos.nombre.trim();
        const nuevaDescripcion = datos.descripcion.trim();

        const resultado = await editarProyecto(proyecto.id, {
            nombre: nuevoNombre !== proyecto.nombre ? nuevoNombre : undefined,
            descripcion: nuevaDescripcion !== proyecto.descripcion ? nuevaDescripcion : undefined,
            portada: portadaCambio ? cambioPortada : undefined,
        });

        if (resultado.ok) {
            onActualizado(resultado.proyecto);
            return;
        }

        const errorNombre = resultado.errores.nombre?.[0];
        const errorDescripcion = resultado.errores.descripcion?.[0];
        const errorPortada = resultado.errores.portada?.[0]
            ?? resultado.errores.quitar_portada?.[0];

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
            toast.add({ title: resultado.mensaje, type: "error" });
        }
    });

    return (
        <Dialog
            open={abierto}
            onOpenChange={(siguiente) => {
                if (!isSubmitting) onAbiertoChange(siguiente);
            }}
        >
            <DialogContent
                showCloseButton={false}
                className="[width:min(calc(100%_-_2*var(--croma-relleno-2xl)),var(--croma-ancho-modal-amplio))] [max-height:calc(100vh_-_var(--croma-margen-4xl))] overflow-auto"
            >
                <div className="mb-margen-lg flex items-start justify-between gap-separacion-lg">
                    <div>
                        <span className="estilo-etiqueta-sm tracking-mayusculas uppercase text-principal">
                            Proyecto
                        </span>
                        <DialogTitle className="mx-0 my-margen-xs">
                            Editar proyecto
                        </DialogTitle>
                        <DialogDescription variant="compact">
                            Actualiza los datos o cambia la portada.
                        </DialogDescription>
                    </div>

                    <DialogClose
                        disabled={isSubmitting}
                        render={
                            <button
                                type="button"
                                aria-label="Cerrar"
                                className="grid h-alto-control aspect-square flex-none cursor-pointer place-items-center rounded-control border border-borde bg-superficie text-texto"
                            />
                        }
                    >
                        <LuX aria-hidden="true" className="size-icono-lg" />
                    </DialogClose>
                </div>

                <form noValidate onSubmit={guardarCambios} aria-busy={isSubmitting}>
                    <CampoFormulario
                        id="editar-nombre-proyecto"
                        {...register("nombre", {
                            validate: (valor) =>
                                !!valor.trim() || "El nombre del proyecto es obligatorio.",
                        })}
                        etiqueta="Nombre del proyecto"
                        icono={LuFolder}
                        required
                        maxLength={MAX_NOMBRE_PROYECTO}
                        contador={nombre.length}
                        error={errors.nombre?.message}
                        aviso={nombre.length >= MAX_NOMBRE_PROYECTO ? `Alcanzaste el máximo de ${MAX_NOMBRE_PROYECTO} caracteres.` : undefined}
                    />

                    <CampoFormulario
                        id="editar-descripcion-proyecto"
                        {...register("descripcion")}
                        etiqueta="Descripción"
                        icono={LuAlignLeft}
                        placeholder="¿Para qué sirve la aplicación y a quién está dirigida?"
                        multilinea
                        maxLength={MAX_DESCRIPCION_PROYECTO}
                        contador={descripcion.length}
                        error={errors.descripcion?.message}
                        aviso={descripcion.length >= MAX_DESCRIPCION_PROYECTO ? `Alcanzaste el máximo de ${MAX_DESCRIPCION_PROYECTO} caracteres.` : undefined}
                    />

                    <SelectorPortadaProyecto
                        id="editar-portada-proyecto"
                        modo="editar"
                        portada={portada}
                        avisoServidor={avisoPortada}
                        onCambiar={(archivo) => {
                            setAvisoPortada("");
                            setCambioPortada(archivo);
                        }}
                    />

                    <div className="mt-margen-sm flex justify-end gap-separacion-sm max-celular:flex-wrap">
                        <DialogClose
                            disabled={isSubmitting}
                            render={<button type="button" className="boton boton-secundario" />}
                        >
                            Cancelar
                        </DialogClose>
                        <button
                            type="submit"
                            className="boton boton-primario transition-none active:transform-none"
                            disabled={isSubmitting || !hayCambios}
                        >
                            {isSubmitting ? "Guardando cambios…" : "Guardar cambios"}
                        </button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
