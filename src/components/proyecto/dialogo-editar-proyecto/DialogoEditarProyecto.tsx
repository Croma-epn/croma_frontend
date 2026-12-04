import { CampoFormulario } from "@/components/formulario/campo-formulario/CampoFormulario";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Proyecto } from "@/interfaces/proyecto/proyecto";
import { MAX_DESCRIPCION_PROYECTO, MAX_NOMBRE_PROYECTO } from "@/lib/limites-proyecto";
import { SelectorPortadaProyecto } from "@/components/proyecto/selector-portada-proyecto/SelectorPortadaProyecto";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { LuAlignLeft, LuFolder, LuX } from "react-icons/lu";

interface DialogoEditarProyectoProps {
    proyecto: Proyecto;
    abierto: boolean;
    onAbiertoChange: (abierto: boolean) => void;
}

export const DialogoEditarProyecto = ({
    proyecto,
    abierto,
    onAbiertoChange
}: DialogoEditarProyectoProps) => {
    const { register, control, formState: { errors } } = useForm<Pick<Proyecto, "nombre" | "descripcion">>({
        mode: "all",
        defaultValues: { nombre: proyecto.nombre, descripcion: proyecto.descripcion },
    });
    const [nombre, descripcion] = useWatch({ control, name: ["nombre", "descripcion"] });

    // undefined conserva la portada guardada, null la quita y File la reemplaza.
    const [cambioPortada, setCambioPortada] = useState<File | null>();
    const portada = cambioPortada === undefined ? proyecto.portada : cambioPortada;

    return (
        <Dialog open={abierto} onOpenChange={onAbiertoChange}>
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
                    aviso={descripcion.length >= MAX_DESCRIPCION_PROYECTO ? `Alcanzaste el máximo de ${MAX_DESCRIPCION_PROYECTO} caracteres.` : undefined}
                />

                <SelectorPortadaProyecto
                    id="editar-portada-proyecto"
                    modo="editar"
                    portada={portada}
                    onCambiar={setCambioPortada}
                />

                <div className="mt-margen-sm flex justify-end gap-separacion-sm max-celular:flex-wrap">
                    <DialogClose
                        render={<button type="button" className="boton boton-secundario" />}
                    >
                        Cancelar
                    </DialogClose>
                    <button type="button" className="boton boton-primario" disabled>
                        Guardar cambios
                    </button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
