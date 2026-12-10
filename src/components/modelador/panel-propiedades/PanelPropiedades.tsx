"use client";

import { ChevronRight, LucideIcon, SlidersHorizontal } from "lucide-react";

interface PanelPropiedadesProps {
    abierto: boolean;
    onAlternar: () => void;
    filas: { icono: LucideIcon; etiqueta: string; valor: string }[];
}

export const PanelPropiedades = ({
    abierto,
    onAlternar,
    filas,
}: PanelPropiedadesProps) => {
    return (
        <div
            className={`pointer-events-none absolute inset-y-0 right-0 z-(--croma-capa-panel) w-ancho-propiedades transition-transform duration-(--croma-duracion-panel) ease-(--croma-curva) motion-reduce:transition-none ${abierto ? "translate-x-0" : "translate-x-full"
                }`}
        >
            <button
                type="button"
                onClick={onAlternar}
                aria-label={abierto ? "Cerrar propiedades" : "Abrir propiedades"}
                aria-expanded={abierto}
                aria-controls="panel-propiedades"
                className={`pointer-events-auto absolute right-full top-margen-flotante flex cursor-pointer items-center justify-center border border-r-0 border-borde text-principal transition-[background-color,color,border-color] duration-(--croma-duracion-normal) ease-(--croma-curva) focus-visible:[outline:var(--croma-foco-ancho)_solid_var(--croma-color-foco)] focus-visible:[outline-offset:var(--croma-foco-separacion)] motion-reduce:transition-none ${abierto
                    ? "h-caja-xl w-caja-xs rounded-l-control bg-superficie hover:bg-principal-suave"
                    : "flex-col gap-separacion-sm rounded-l-tarjeta bg-principal-palido px-relleno-sm py-relleno-md shadow-sutil hover:border-borde-principal hover:bg-superficie hover:text-texto"
                    }`}
            >
                {abierto ? (
                    <ChevronRight aria-hidden="true" className="size-icono-sm" />
                ) : (
                    <>
                        <SlidersHorizontal
                            aria-hidden="true"
                            className="size-icono-sm"
                        />
                        <span
                            className="text-nota font-negrita"
                            style={{ writingMode: "vertical-rl" }}
                        >
                            Propiedades
                        </span>
                    </>
                )}
            </button>

            <aside
                id="panel-propiedades"
                aria-label="Propiedades"
                inert={!abierto}
                className="pointer-events-auto h-full overflow-y-auto border-l border-borde bg-superficie px-relleno-lg py-relleno-2xl"
            >
                <h2 className="m-0 estilo-etiqueta-sm tracking-mayusculas text-texto-secundario uppercase">
                    Propiedades
                </h2>

                <section className="mt-[calc(var(--croma-margen-sm)+var(--croma-relleno-xs)+var(--croma-relleno-sm))]">
                    <h3 className="m-0 estilo-etiqueta-md text-texto">
                        Identificación
                    </h3>
                    <dl className="m-0 mt-margen-sm flex flex-col gap-separacion-sm">
                        {filas.map(({ icono: Icono, etiqueta, valor }) => (
                            <div
                                key={etiqueta}
                                className="flex min-h-alto-linea-propiedad items-center gap-separacion-sm estilo-cuerpo-sm"
                            >
                                <dt className="flex flex-none items-center gap-separacion-sm font-medio text-texto-secundario">
                                    <Icono aria-hidden="true" className="size-icono-xs flex-none text-texto-tenue" />
                                    <span>{etiqueta}:</span>
                                </dt>
                                <dd className="m-0 min-w-0 font-semi wrap-anywhere text-texto">
                                    {valor}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </section>
            </aside>
        </div>
    );
}