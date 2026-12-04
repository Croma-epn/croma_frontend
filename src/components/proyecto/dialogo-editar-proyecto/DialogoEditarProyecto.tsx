import { CampoFormulario } from "@/components/formulario/campo-formulario/CampoFormulario";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Proyecto } from "@/interfaces/proyecto/proyecto";
import Image from "next/image";
import { LuAlignLeft, LuFolder, LuImage, LuX } from "react-icons/lu";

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
                    etiqueta="Nombre del proyecto"
                    icono={LuFolder}
                    defaultValue={proyecto.nombre}
                    required
                />

                <CampoFormulario
                    id="editar-descripcion-proyecto"
                    etiqueta="Descripción"
                    icono={LuAlignLeft}
                    defaultValue={proyecto.descripcion}
                    multilinea
                />

                <div className="grid gap-separacion-sm">
                    <p className="inline-flex items-center gap-separacion-sm estilo-etiqueta-sm text-texto-fuerte">
                        <LuImage
                            aria-hidden="true"
                            className="size-icono-sm text-principal"
                        />
                        Imagen de portada
                    </p>

                    <div className="relative grid h-(--croma-portada-vista-alto-amplio) w-(--croma-portada-vista-ancho-amplio) place-items-center overflow-hidden rounded-control border border-dashed border-borde-campo bg-fondo text-texto-tenue">
                        {proyecto.portada ? (
                            <Image
                                src={proyecto.portada}
                                alt={`Portada de ${proyecto.nombre}`}
                                fill
                                className="object-cover"
                            />
                        ) : (
                            <span role="img" aria-label="Sin imagen de portada">
                                <LuImage aria-hidden="true" className="size-icono-xl" />
                            </span>
                        )}
                    </div>
                </div>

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
