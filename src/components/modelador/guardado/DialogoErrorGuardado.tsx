"use client";

import { useRef } from "react";
import { LuCircleAlert } from "react-icons/lu";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
} from "@/components/ui/dialog";

interface DialogoErrorGuardadoProps {
    abierto: boolean;
    onReintentar: () => void;
    onSalirSinGuardar: () => void;
}

export const DialogoErrorGuardado = ({
    abierto,
    onReintentar,
    onSalirSinGuardar,
}: DialogoErrorGuardadoProps) => {
    const botonReintentar = useRef<HTMLButtonElement>(null);

    return (
        <Dialog open={abierto}>
            <DialogContent
                role="alertdialog"
                showCloseButton={false}
                initialFocus={botonReintentar}
                finalFocus={false}
            >
                <span
                    aria-hidden="true"
                    className="mx-auto mt-0 mb-margen-lg grid size-caja-lg place-items-center rounded-tarjeta bg-error-suave text-error"
                >
                    <LuCircleAlert className="size-icono-lg" />
                </span>

                <div>
                    <DialogTitle className="mb-margen-sm text-center">
                        No se pudieron guardar tus cambios
                    </DialogTitle>

                    <DialogDescription className="my-margen-lg text-center">
                        No cierres el proyecto e intenta otra vez.
                        Si sales ahora, perderás los cambios sin guardar.
                    </DialogDescription>
                </div>

                <div className="mt-margen-2xl flex flex-wrap justify-center gap-separacion-sm">
                    <button
                        type="button"
                        className="boton boton-peligro"
                        onClick={onSalirSinGuardar}
                    >
                        Salir sin guardar
                    </button>

                    <button
                        ref={botonReintentar}
                        type="button"
                        className="boton boton-primario"
                        onClick={onReintentar}
                    >
                        Reintentar
                    </button>
                </div>
            </DialogContent>
        </Dialog>
    );
};