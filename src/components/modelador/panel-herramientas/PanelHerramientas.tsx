"use client";

import { ChevronLeft, Smartphone, Wrench } from "lucide-react";

interface PanelHerramientasProps {
    abierto: boolean;
    onAlternar: () => void;
    onAgregarPantalla: () => void;
}

export const PanelHerramientas = ({
    abierto,
    onAlternar,
    onAgregarPantalla,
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
                className={`absolute left-0 top-4 z-20 flex cursor-pointer flex-col items-center gap-2 rounded-r-xl border border-l-0 border-borde bg-principal-palido px-2 py-3 text-principal shadow-sm transition-[opacity,transform,background-color,color,border-color] duration-200 ease-[ease] hover:border-morado-200 hover:bg-superficie hover:text-texto focus-visible:outline-2 focus-visible:outline-principal motion-reduce:transition-none ${abierto ? "pointer-events-none -translate-x-2.5 opacity-0" : "translate-x-0 opacity-100"}`}
            >
                <Wrench aria-hidden="true" className="size-4" />
                <span
                    className="text-nota font-bold"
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
                className={`absolute inset-y-0 left-0 z-20 w-60 border-r border-borde bg-superficie transition-transform duration-280 ease-[ease] motion-reduce:transition-none ${abierto ? "translate-x-0 shadow-lg" : "pointer-events-none -translate-x-[calc(100%+28px)]"}`}
            >
                <button
                    type="button"
                    onClick={onAlternar}
                    aria-label="Cerrar herramientas"
                    aria-expanded={abierto}
                    aria-controls="panel-herramientas"
                    className="absolute -right-7 top-4 flex h-14 w-7 cursor-pointer items-center justify-center rounded-r-lg border border-l-0 border-borde bg-superficie text-principal transition-colors duration-150 hover:bg-principal-suave focus-visible:outline-2 focus-visible:outline-principal"
                >
                    <ChevronLeft aria-hidden="true" className="size-4" />
                </button>

                <div className="h-full overflow-y-auto p-4">
                    <h2 className="text-sm font-semibold text-texto">
                        Herramientas
                    </h2>
                    <p className="mt-2 text-nota leading-[1.7] text-texto-secundario">
                        Clic o arrastrar al lienzo
                    </p>
                    <button
                        type="button"
                        className="mt-4 flex w-full cursor-pointer items-center gap-3 rounded-lg border border-[#ded9e9] bg-[#f9f7fc] p-3 text-etiqueta font-bold text-texto transition-[border-color,background-color,transform] duration-150 hover:-translate-y-px hover:border-[#9781c9] hover:bg-principal-palido focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-principal"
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
                        <span className="flex size-8 items-center justify-center rounded-md bg-principal-suave text-principal">
                            <Smartphone aria-hidden="true" className="size-4" />
                        </span>
                        Pantalla
                    </button>
                </div>
            </aside>
        </>
    );
}
