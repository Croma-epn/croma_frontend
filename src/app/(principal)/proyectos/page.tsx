"use client";

import { GridProyecto } from '@/components/proyectos/grid-proyecto/GridProyecto';
import { ListaProyectos } from '@/components/proyectos/lista-proyectos/ListaProyectos';
import { guardarVistaProyectos, leerVistaProyectos, VistaProyectos } from '@/lib/vista-proyectos';
import { proyectosSeed } from '@/seed/proyectos.seed';
import { useState } from 'react';
import { LuFolder, LuLayoutGrid, LuList } from 'react-icons/lu';

export default function ProyectosPagina() {
    const [vista, setVista] = useState(leerVistaProyectos);

    function cambiarVista(nuevaVista: VistaProyectos) {
        setVista(nuevaVista);
        guardarVistaProyectos(nuevaVista);
    }

    const proyectos = proyectosSeed;
    const total = proyectos.length;

    return (
        <main className="mx-auto max-w-370 px-[clamp(20px,3vw,40px)] pt-10 pb-15 max-[760px]:px-4 max-[760px]:pt-7 max-[760px]:pb-10">
            <header className="mb-8 flex flex-wrap items-end justify-between gap-5 pt-2">
                <div className="flex flex-col items-start gap-5">
                    <h1 className="font-titulo text-titulo leading-[1.1] font-extrabold tracking-tighter">
                        Mis proyectos
                    </h1>

                    <span className="inline-flex items-center gap-1 rounded-full bg-principal-suave px-2 py-1 text-nota font-bold text-principal">
                        <LuFolder aria-hidden="true" className="size-3" />
                        {total} {total === 1 ? "proyecto" : "proyectos"}
                    </span>
                </div>
                <div
                    role="group"
                    aria-label="Vista de proyectos"
                    className="flex shrink-0 items-center gap-0.5 rounded-control bg-fondo p-1"
                >
                    <button
                        type="button"
                        aria-label="Vista de tablero"
                        aria-pressed={vista === "tablero"}
                        className="grid size-8 cursor-pointer place-items-center rounded-lg text-texto-secundario hover:text-texto aria-pressed:bg-superficie aria-pressed:text-principal aria-pressed:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-principal"
                        onClick={() => cambiarVista("tablero")}
                    >
                        <LuLayoutGrid aria-hidden="true" className="size-4" />
                    </button>

                    <button
                        type="button"
                        aria-label="Vista de lista"
                        aria-pressed={vista === "lista"}
                        className="grid size-8 cursor-pointer place-items-center rounded-lg text-texto-secundario hover:text-texto aria-pressed:bg-superficie aria-pressed:text-principal aria-pressed:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-principal"
                        onClick={() => cambiarVista("lista")}
                    >
                        <LuList aria-hidden="true" className="size-4" />
                    </button>
                </div>
            </header>

            {vista === "tablero" ? (
                <GridProyecto proyectos={[]} />
            ) : (
                <ListaProyectos proyectos={[]} />
            )}
        </main>
    );
}
