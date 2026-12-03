"use client";

import { useRef } from "react";
import { LuInfo } from "react-icons/lu";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogTitle,
} from "@/components/ui/dialog";

interface DialogoCierreSesionProps {
    abierto: boolean;
    onAbiertoChange: (abierto: boolean) => void;
    onConfirmar: () => void;
    cerrando?: boolean;
}

export const DialogoCierreSesion = ({
    abierto,
    onAbiertoChange,
    onConfirmar,
    cerrando = false,
}: DialogoCierreSesionProps) => {
    const botonCancelar = useRef<HTMLButtonElement>(null);

    return (
        <Dialog open={abierto} onOpenChange={(valor) => {
            if (!cerrando) onAbiertoChange(valor);
        }}>
            <DialogContent
                showCloseButton={false}
                initialFocus={botonCancelar}
                finalFocus={false}
                aria-busy={cerrando}
            >
                <span aria-hidden="true" className="mx-auto mt-0 mb-margen-lg grid size-caja-lg place-items-center rounded-tarjeta bg-error-suave text-error">
                    <LuInfo className="size-icono-lg" />
                </span>
                <div>
                    <DialogTitle className="mb-margen-sm text-center">¿Cerrar sesión?</DialogTitle>
                    <DialogDescription className="my-margen-lg text-center">
                        Tus proyectos se mantienen guardados.
                    </DialogDescription>
                </div>
                <div className="mt-margen-2xl flex flex-wrap justify-center gap-separacion-sm">
                    <DialogClose disabled={cerrando} render={<button type="button" ref={botonCancelar} className="boton boton-secundario" />}>
                        Seguir aquí
                    </DialogClose>
                    <button type="button" disabled={cerrando} onClick={onConfirmar} className="boton boton-peligro">
                        {cerrando ? "Cerrando sesión…" : "Cerrar sesión"}
                    </button>
                </div>
            </DialogContent>
        </Dialog>
    );
};
