"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { toast } from "@/components/ui/toast";
import { useAutenticacionStore } from "@/store/autenticacion/autenticacion.store";

export const ControlSesion = ({
    children,
    soloInvitados = false,
}: {
    children: ReactNode;
    soloInvitados?: boolean;
}) => {
    const router = useRouter();
    const estado = useAutenticacionStore((sesion) => sesion.estado);
    const usuario = useAutenticacionStore((sesion) => sesion.usuario);
    const mensajeError = useAutenticacionStore((sesion) => sesion.mensajeError);
    const restaurarSesion = useAutenticacionStore((sesion) => sesion.restaurarSesion);
    const errorNotificado = useRef<string | null>(null);
    const rutaDestino = soloInvitados
        ? estado === "autenticado" && usuario ? "/proyectos" : null
        : estado === "no-autenticado" ? "/autenticacion/inicio-sesion" : null;

    useEffect(() => {
        if (estado === "sin-comprobar") {
            void restaurarSesion();
        }

        if (rutaDestino) {
            router.replace(rutaDestino);
        }
    }, [estado, restaurarSesion, router, rutaDestino]);

    useEffect(() => {
        if (estado !== "error") {
            errorNotificado.current = null;
            return;
        }

        if (mensajeError && mensajeError !== errorNotificado.current) {
            errorNotificado.current = mensajeError;
            toast.add({ title: mensajeError, type: "error" });
        }
    }, [estado, mensajeError]);

    if (soloInvitados ? estado === "no-autenticado" : estado === "autenticado" && usuario) {
        return <>{children}</>;
    }

    if (estado === "error") {
        return (
            <div className="flex min-h-dvh flex-col items-center justify-center gap-separacion-lg bg-fondo px-relleno-2xl text-center text-texto">
                {mensajeError && <p>{mensajeError}</p>}
                <button
                    type="button"
                    className="boton boton-primario"
                    onClick={() => { void restaurarSesion(); }}
                >
                    Reintentar
                </button>
            </div>
        );
    }

    return (
        <div
            role="status"
            aria-live="polite"
            className="min-h-dvh bg-fondo"
        >
            <span className="sr-only">
                {rutaDestino ? "Redirigiendo…" : "Cargando…"}
            </span>
        </div>
    );
};
