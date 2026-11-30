"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "@/components/ui/toast";
import { useRef, useState } from "react";
import { DialogoCierreSesion } from "@/components/inicio-sesion/confirmacion-cierre-sesion/DialogoCierreSesion";
import { LuLogOut } from "react-icons/lu";
import { useAutenticacionStore } from "@/store/autenticacion/autenticacion.store";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface EncabezadoProps {
    onSolicitarCierreSesion?: () => void;
}

export const Encabezado = ({ onSolicitarCierreSesion }: EncabezadoProps) => {
    const usuario = useAutenticacionStore((sesion) => sesion.usuario);
    const cerrarSesion = useAutenticacionStore((sesion) => sesion.cerrarSesion);
    const cerrandoSesion = useAutenticacionStore((sesion) => sesion.cerrandoSesion);
    const router = useRouter();
    const ruta = usePathname();
    // Detecta si la ruta actual corresponde a un proyecto abierto (por ejemplo, "/proyecto/123")
    const esProyectoAbierto = /^\/proyecto\/[^/]+$/.test(ruta)
        && ruta !== "/proyecto/crear";
    // Determina el título del contexto según la ruta actual
    const tituloContexto = ruta === "/proyectos"
        ? "Mis proyectos"
        : esProyectoAbierto
            ? "Nombre del proyecto"
            : "";
    const [confirmacionAbierta, setConfirmacionAbierta] = useState(false);
    const [procesandoCierre, setProcesandoCierre] = useState(false);
    const cierreSolicitado = useRef(false);

    const confirmarCierreSesion = async () => {
        if (cierreSolicitado.current) return;
        cierreSolicitado.current = true;
        setProcesandoCierre(true);

        try {
            const resultado = await cerrarSesion();
            if (!resultado.ok) {
                toast.add({ title: resultado.mensaje, type: "error" });
                return;
            }

            setConfirmacionAbierta(false);
            router.replace("/autenticacion/inicio-sesion");
            toast.add({ title: resultado.mensaje, type: "success" });
        } catch {
            toast.add({ title: "No se pudo cerrar sesión. Inténtalo de nuevo.", type: "error" });
        } finally {
            cierreSolicitado.current = false;
            setProcesandoCierre(false);
        }
    };

    if (!usuario) return null;

    const inicial = Array.from(usuario.nombre.trim())[0]?.toLocaleUpperCase("es") || "?";

    return (
        <header className="flex h-[var(--alto-encabezado)] shrink-0 items-center justify-between border-b border-borde bg-superficie px-[clamp(20px,3vw,40px)] max-[760px]:px-4">
            <div className="flex min-w-0 items-center gap-3">
                <Link
                    href="/proyectos"
                    aria-label="Croma, mis proyectos"
                    className="flex shrink-0 items-center gap-2 rounded-control py-1 pr-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-principal"
                >
                    <Image
                        src="/icon.png"
                        alt=""
                        width={28}
                        height={28}
                        className="size-7 rounded-lg object-contain"
                    />
                    <span className="font-titulo text-destacado font-extrabold tracking-tight text-texto">
                        Croma
                    </span>
                </Link>

                {tituloContexto && (
                    <div className="flex min-w-0 items-center gap-3">
                        <span aria-hidden="true" className="text-neutro-300">
                            /
                        </span>
                        <span className="truncate text-etiqueta font-bold text-texto">
                            {tituloContexto}
                        </span>
                    </div>
                )}
            </div>

            <DropdownMenu>
                <DropdownMenuTrigger
                    aria-label={`Abrir menú de ${usuario.nombre}`}
                    className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-neutro-200 bg-principal-suave text-nota font-bold text-principal outline-none transition-[border-color,box-shadow] hover:border-morado-200 hover:ring-3 hover:ring-principal-suave focus-visible:border-morado-200 focus-visible:ring-3 focus-visible:ring-morado-200"
                >
                    <span aria-hidden="true">{inicial}</span>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                    align="end"
                    sideOffset={10}
                    className="w-64 max-w-[calc(100vw-2rem)] rounded-tarjeta border border-borde bg-superficie p-3 text-texto shadow-tarjeta ring-0"
                >
                    <DropdownMenuGroup>
                        <DropdownMenuLabel className="flex items-center gap-3 px-1 py-1.5 font-normal">
                            <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-marca bg-principal-suave text-etiqueta font-bold text-principal">
                                {inicial}
                            </span>
                            <span className="min-w-0">
                                <span className="block truncate text-etiqueta font-bold text-texto" title={usuario.nombre}>{usuario.nombre}</span>
                                <span className="mt-0.5 block truncate text-nota text-texto-secundario" title={usuario.correo}>{usuario.correo}</span>
                            </span>
                        </DropdownMenuLabel>
                    </DropdownMenuGroup>

                    <DropdownMenuSeparator className="my-2 bg-borde" />

                    <DropdownMenuItem
                        onClick={() => {
                            setConfirmacionAbierta(true);
                            onSolicitarCierreSesion?.();
                        }}
                        className="min-h-9 cursor-pointer gap-3 rounded-control px-2 text-etiqueta font-semibold text-error focus:bg-error-suave focus:text-error not-data-[variant=destructive]:focus:**:text-error"
                    >
                        <LuLogOut aria-hidden="true" className="size-4" />
                        Cerrar sesión
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <DialogoCierreSesion
                abierto={confirmacionAbierta}
                onAbiertoChange={setConfirmacionAbierta}
                onConfirmar={confirmarCierreSesion}
                cerrando={procesandoCierre || cerrandoSesion}
            />
        </header>
    );
};
