"use client";

import { ChevronLeft, Smartphone, Wrench } from "lucide-react";
import { tiposControlCroma, type TipoControlCroma } from "@/modelador/croma/agregarControl";
import { formatoControl } from "@/modelador/interaccion/arrastreControl";
import { herramientasControl } from "@/modelador/presentacion/controles";

const estiloHerramienta = "flex w-full cursor-pointer items-start gap-separacion-md rounded-tarjeta border border-borde-campo bg-fondo p-relleno-md text-left text-texto [transition:var(--croma-duracion-rapida)] hover:border-principal-tenue hover:bg-principal-palido hover:[transform:translateY(var(--croma-elevacion-hover-sutil))] max-celular:gap-separacion-sm max-celular:p-relleno-sm";

interface PanelHerramientasProps {
    abierto: boolean;
    onAlternar: () => void;
    onAgregarPantalla: () => void;
    onAgregarControl: (tipo: TipoControlCroma) => void;
}

export const PanelHerramientas = ({
    abierto,
    onAlternar,
    onAgregarPantalla,
    onAgregarControl,
}: PanelHerramientasProps) => {

    return (
        <>
            <button
                type="button"
                onClick={onAlternar}
                aria-label="Abrir herramientas"
                aria-expanded={abierto}
                aria-controls="panel-herramientas"
                tabIndex={abierto ? -1 : 0}
                aria-hidden={abierto}
                className={`absolute top-margen-flotante left-0 z-(--croma-capa-panel) flex cursor-pointer flex-col items-center gap-separacion-sm rounded-r-tarjeta border border-l-0 border-borde bg-principal-palido px-relleno-sm py-relleno-md text-principal shadow-sutil transition-[opacity,transform,background-color,color,border-color] duration-(--croma-duracion-normal) ease-(--croma-curva) hover:border-borde-principal hover:bg-superficie hover:text-texto focus-visible:[outline:var(--croma-foco-ancho)_solid_var(--croma-color-foco)] focus-visible:[outline-offset:var(--croma-foco-separacion)] motion-reduce:transition-none ${abierto ? "pointer-events-none -translate-x-margen-sm opacity-0" : "translate-x-0 opacity-100"}`}
            >
                <Wrench aria-hidden="true" className="size-icono-sm" />
                <span
                    className="text-nota font-negrita"
                    style={{ writingMode: "vertical-rl" }}
                >
                    Herramientas
                </span>
            </button>
            <aside
                id="panel-herramientas"
                aria-label="Herramientas"
                inert={!abierto}
                aria-hidden={!abierto}
                className={`absolute inset-y-0 left-0 z-(--croma-capa-panel) w-ancho-paleta border-r border-r-borde bg-superficie transition-transform duration-(--croma-duracion-panel) ease-(--croma-curva) motion-reduce:transition-none ${abierto ? "translate-x-0" : "pointer-events-none -translate-x-[calc(100%+var(--croma-caja-xs))]"}`}
            >
                <button
                    type="button"
                    onClick={onAlternar}
                    aria-label="Cerrar herramientas"
                    aria-expanded={abierto}
                    aria-controls="panel-herramientas"
                    className="absolute top-margen-flotante -right-caja-xs flex h-caja-xl w-caja-xs cursor-pointer items-center justify-center rounded-r-control border border-l-0 border-borde bg-superficie text-principal transition-colors duration-(--croma-duracion-rapida) ease-(--croma-curva) hover:bg-principal-suave focus-visible:[outline:var(--croma-foco-ancho)_solid_var(--croma-color-foco)] focus-visible:[outline-offset:var(--croma-foco-separacion)]"
                >
                    <ChevronLeft aria-hidden="true" className="size-icono-sm" />
                </button>

                <div className="flex h-full flex-col overflow-y-auto px-relleno-lg py-relleno-2xl">
                    <h2 className="m-0 estilo-etiqueta-md text-texto">
                        Herramientas
                    </h2>
                    <p className="mx-0 mt-margen-xs mb-margen-lg estilo-cuerpo-sm text-texto-secundario">
                        Clic o arrastrar al lienzo
                    </p>
                    <p className="mx-0 mt-0 mb-margen-sm estilo-etiqueta-sm tracking-mayusculas text-texto-secundario uppercase">
                        Pantallas
                    </p>
                    <button
                        type="button"
                        aria-label="Pantalla"
                        aria-describedby="herramienta-pantalla-descripcion"
                        className={estiloHerramienta}
                        onClick={onAgregarPantalla}
                        draggable
                        onDragStart={(evento) => {
                            evento.dataTransfer.setData(
                                "application/x-croma-elemento",
                                "pantalla",
                            );
                            evento.dataTransfer.effectAllowed = "copy";
                        }}
                    >
                        <span className="grid size-caja-md place-items-center rounded-control bg-principal-suave text-principal">
                            <Smartphone aria-hidden="true" className="size-icono-lg" />
                        </span>
                        <span>
                            <strong className="block estilo-etiqueta-sm">Pantalla</strong>
                            <small id="herramienta-pantalla-descripcion" className="mt-margen-2xs block estilo-compacto-sm text-texto-secundario">Una vista de la aplicación</small>
                        </span>
                    </button>
                    <p className="mx-0 mt-margen-lg mb-margen-sm estilo-etiqueta-sm tracking-mayusculas text-texto-secundario uppercase">
                        Controles
                    </p>
                    <div className="flex flex-col gap-separacion-sm">
                        {tiposControlCroma.map((tipo) => {
                            const { icono: Icono, nombre, descripcion } = herramientasControl[tipo];
                            const descripcionId = `herramienta-${tipo}-descripcion`;
                            return (
                                <button
                                    key={tipo}
                                    type="button"
                                    aria-label={nombre}
                                    aria-describedby={descripcionId}
                                    className={estiloHerramienta}
                                    onClick={() => onAgregarControl(tipo)}
                                    draggable
                                    onDragStart={({ dataTransfer }) => {
                                        dataTransfer.setData(formatoControl(tipo), tipo);
                                        dataTransfer.effectAllowed = "copy";
                                    }}
                                >
                                    <span className="grid size-caja-md shrink-0 place-items-center rounded-control bg-principal-suave text-principal">
                                        <Icono aria-hidden="true" className="size-icono-lg" />
                                    </span>
                                    <span>
                                        <strong className="block estilo-etiqueta-sm">{nombre}</strong>
                                        <small id={descripcionId} className="mt-margen-2xs block estilo-compacto-sm text-texto-secundario">{descripcion}</small>
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </aside>
        </>
    );
}
