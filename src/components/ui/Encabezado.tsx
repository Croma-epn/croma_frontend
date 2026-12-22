"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "@/components/ui/toast";
import { useContext, useRef, useState } from "react";
import { ProyectoAbiertoContexto } from "@/components/proyecto/proyecto-abierto/ProveedorProyectoAbierto";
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
import { InformacionGuardado } from "../modelador/guardado/InformacionGuardado";
import { BotonGuardar } from "../modelador/guardado/BotonGuardar";

interface EncabezadoProps {
    onSolicitarCierreSesion?: () => void;
}

export const Encabezado = ({ onSolicitarCierreSesion }: EncabezadoProps) => {
    const usuario = useAutenticacionStore((sesion) => sesion.usuario);
    const cerrarSesion = useAutenticacionStore((sesion) => sesion.cerrarSesion);
    const cerrandoSesion = useAutenticacionStore((sesion) => sesion.cerrandoSesion);
    const router = useRouter();
    const ruta = usePathname();
    const proyectoAbierto = useContext(ProyectoAbiertoContexto)?.proyectoAbierto;
    const proyectoEnLienzo =
        proyectoAbierto && ruta === `/proyecto/${proyectoAbierto.id}`
            ? proyectoAbierto
            : null;

    const tituloProyecto = proyectoEnLienzo?.nombre ?? "";
    // Determina el título del contexto según la ruta actual
    const tituloContexto = ruta === "/proyectos"
        ? "Mis proyectos"
        : ruta === "/proyecto/crear"
            ? "Crear proyecto"
            : tituloProyecto;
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

    // Iniciales de las dos primeras palabras, como en el prototipo.
    const inicial = usuario.nombre.trim().split(/\s+/).slice(0, 2)
        .map((palabra) => Array.from(palabra)[0] ?? "").join("").toLocaleUpperCase("es") || "?";

    return (
        <header className="sticky top-0 z-(--croma-capa-encabezado) flex h-alto-encabezado shrink-0 items-center justify-between gap-separacion-lg border-b border-b-borde bg-superficie [padding:0_clamp(var(--croma-relleno-xl),var(--croma-relleno-pagina-fluido),var(--croma-relleno-4xl))] max-celular:gap-separacion-sm max-celular:px-relleno-lg max-celular:py-0">
            <div className="flex min-w-0 flex-1 items-center gap-separacion-md">
                <Link
                    href="/proyectos"
                    aria-label="Croma, mis proyectos"
                    className="group flex shrink-0 items-center gap-separacion-sm rounded-control py-relleno-xs pr-relleno-xs pl-0 text-texto focus-visible:[outline:var(--croma-foco-ancho)_solid_var(--croma-color-foco)] focus-visible:[outline-offset:var(--croma-foco-separacion)]"
                >
                    <span className="relative grid size-caja-xs place-items-center overflow-hidden rounded-sm shadow-boton [transition:transform_var(--croma-duracion-normal)] group-hover:[transform:scale(var(--croma-escala-hover))]">
                        <Image src="/icon.png" alt="" fill sizes="auto" className="object-cover [border-radius:inherit]" />
                    </span>
                    <span className="estilo-titulo-md tracking-subtitulo max-celular-sm:hidden">
                        Croma
                    </span>
                </Link>

                {tituloContexto && (
                    <div className="flex min-w-0 flex-1 items-center gap-separacion-md">
                        <span aria-hidden="true" className="text-texto-tenue">
                            /
                        </span>
                        <span className="max-w-ancho-nombre-barra-max truncate estilo-etiqueta-sm text-texto">
                            {tituloContexto}
                        </span>
                    </div>
                )}
            </div>

            {proyectoEnLienzo && (
                <div className="ml-auto flex min-w-0 items-center gap-separacion-md">
                    <InformacionGuardado
                        ultimoGuardado={proyectoEnLienzo.actualizado_en}
                    />

                    {proyectoEnLienzo.onGuardar && (
                        <BotonGuardar
                            estado={proyectoEnLienzo.estadoGuardado}
                            onGuardar={proyectoEnLienzo.onGuardar}
                        />
                    )}
                </div>
            )}

            <DropdownMenu>
                <DropdownMenuTrigger
                    aria-label={`Abrir menú de ${usuario.nombre}`}
                    className="grid size-caja-sm cursor-pointer place-items-center rounded-full border border-borde-campo bg-principal-suave p-0 estilo-etiqueta-sm text-principal [transition:box-shadow_var(--croma-duracion-rapida),border-color_var(--croma-duracion-rapida)] hover:border-borde-principal hover:shadow-(--croma-anillo-foco)"
                >
                    <span aria-hidden="true">{inicial}</span>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                    align="end"
                    sideOffset={0}
                    className="mt-margen-menu w-ancho-menu-amplio"
                >
                    <DropdownMenuGroup>
                        <DropdownMenuLabel className="flex min-w-0 items-center gap-separacion-sm">
                            <span aria-hidden="true" className="grid size-caja-md flex-none place-items-center rounded-tarjeta bg-principal-suave estilo-etiqueta-sm text-principal">
                                {inicial}
                            </span>
                            <span className="min-w-0">
                                <span className="block truncate estilo-etiqueta-sm text-texto" title={usuario.nombre}>{usuario.nombre}</span>
                                <span className="block truncate estilo-cuerpo-sm text-texto-secundario" title={usuario.correo}>{usuario.correo}</span>
                            </span>
                        </DropdownMenuLabel>
                    </DropdownMenuGroup>

                    <DropdownMenuSeparator />

                    <DropdownMenuItem
                        onClick={() => {
                            setConfirmacionAbierta(true);
                            onSolicitarCierreSesion?.();
                        }}
                        variant="destructive"
                        className="cursor-pointer"
                    >
                        <LuLogOut aria-hidden="true" />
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
