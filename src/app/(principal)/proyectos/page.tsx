"use client";

import { GridProyecto } from '@/components/proyectos/grid-proyecto/GridProyecto';
import { ListaProyectos } from '@/components/proyectos/lista-proyectos/ListaProyectos';
import { SelectorOrdenProyectos } from '@/components/proyectos/orden-proyectos/SelectorOrdenProyectos';
import { guardarOrdenProyectos, leerOrdenProyectos, type OrdenProyectos } from '@/lib/orden-proyectos';
import { guardarVistaProyectos, leerVistaProyectos, VistaProyectos } from '@/lib/vista-proyectos';
import { proyectosSeed } from '@/seed/proyectos.seed';
import { useState } from 'react';
import { LuFolder, LuLayoutGrid, LuList, LuSearch } from 'react-icons/lu';

export default function ProyectosPagina() {
    const [vista, setVista] = useState(leerVistaProyectos);
    function cambiarVista(nuevaVista: VistaProyectos) {
        setVista(nuevaVista);
        guardarVistaProyectos(nuevaVista);
    }

    const [busqueda, setBusqueda] = useState("");
    const [orden, setOrden] = useState(leerOrdenProyectos);

    function cambiarOrden(nuevoOrden: OrdenProyectos) {
        setOrden(nuevoOrden);
        guardarOrdenProyectos(nuevoOrden);
    }

    const proyectos = proyectosSeed;
    const total = proyectos.length;

    const consulta = busqueda.trim().toLocaleLowerCase("es");

    const proyectosVisibles = consulta
        ? proyectos.filter(({ nombre, descripcion }) =>
            nombre.toLocaleLowerCase("es").includes(consulta) ||
            descripcion.toLocaleLowerCase("es").includes(consulta)
        )
        : proyectos;

    const proyectosOrdenados = [...proyectosVisibles].sort((primero, segundo) => {
        const fechaPrimero = Date.parse(primero.actualizado_en);
        const fechaSegundo = Date.parse(segundo.actualizado_en);

        return orden === "recientes"
            ? fechaSegundo - fechaPrimero
            : fechaPrimero - fechaSegundo;
    });

    const textoConteo = consulta
        ? `${proyectosVisibles.length} de ${total}`
        : `${total} ${total === 1 ? "proyecto" : "proyectos"}`;

    return (
        <main className="mx-auto max-w-ancho-pagina [padding:var(--croma-relleno-4xl)_clamp(var(--croma-relleno-xl),var(--croma-relleno-pagina-fluido),var(--croma-relleno-4xl))_var(--croma-relleno-6xl)] [animation:fadeIn_var(--croma-duracion-normal)_var(--croma-curva)] max-celular:px-relleno-lg max-celular:pt-relleno-2xl max-celular:pb-relleno-4xl">
            <header className="mb-margen-3xl flex flex-wrap items-end justify-between gap-separacion-xl max-celular:flex-col max-celular:items-start">
                <div className="flex flex-col items-start">
                    <h1 className="my-margen-sm inline-flex items-center gap-separacion-sm estilo-titulo-2xl tracking-titulo">
                        Mis proyectos
                    </h1>

                    <span className="mt-margen-md inline-flex items-center gap-separacion-xs py-relleno-xs px-relleno-sm rounded-completo bg-principal-suave text-principal estilo-etiqueta-sm">
                        <LuFolder aria-hidden="true" className="w-icono-xs h-icono-xs" />
                        {textoConteo}
                    </span>
                </div>
                <div className="flex flex-wrap items-center justify-end gap-separacion-sm max-celular:w-full max-celular:justify-start">
                    <div className="relative flex items-center max-celular:[flex:1_1_100%]">
                        <LuSearch
                            aria-hidden="true"
                            className="absolute left-margen-md w-icono-sm h-icono-sm text-texto-tenue pointer-events-none"
                        />
                        <input
                            type="search"
                            aria-label="Buscar proyectos"
                            placeholder="Buscar proyectos…"
                            autoComplete="off"
                            value={busqueda}
                            onChange={(evento) => setBusqueda(evento.target.value)}
                            className="w-ancho-busqueda h-alto-control pr-relleno-md pl-relleno-3xl border border-borde-campo rounded-control bg-superficie text-texto estilo-cuerpo-sm placeholder:text-texto-secundario focus:border-principal focus:outline-none focus:shadow-(--croma-anillo-foco) max-escritorio:w-ancho-busqueda-sm max-celular:w-full"
                        />
                    </div>
                    <SelectorOrdenProyectos orden={orden} onCambiar={cambiarOrden} />
                    <div
                        role="group"
                        aria-label="Vista de proyectos"
                        className="flex shrink-0 gap-separacion-2xs p-relleno-xs rounded-control bg-fondo"
                    >
                        <button
                            type="button"
                            aria-label="Vista de tablero"
                            aria-pressed={vista === "tablero"}
                            className="w-caja-sm h-alto-control-denso grid cursor-pointer place-items-center rounded-sm text-texto-secundario hover:text-texto aria-pressed:bg-superficie aria-pressed:text-principal aria-pressed:shadow-sutil focus-visible:[outline:var(--croma-foco-ancho)_solid_var(--croma-color-foco)] focus-visible:[outline-offset:var(--croma-foco-separacion)]"
                            onClick={() => cambiarVista("tablero")}
                        >
                            <LuLayoutGrid aria-hidden="true" className="w-icono-md h-icono-md" />
                        </button>

                        <button
                            type="button"
                            aria-label="Vista de lista"
                            aria-pressed={vista === "lista"}
                            className="w-caja-sm h-alto-control-denso grid cursor-pointer place-items-center rounded-sm text-texto-secundario hover:text-texto aria-pressed:bg-superficie aria-pressed:text-principal aria-pressed:shadow-sutil focus-visible:[outline:var(--croma-foco-ancho)_solid_var(--croma-color-foco)] focus-visible:[outline-offset:var(--croma-foco-separacion)]"
                            onClick={() => cambiarVista("lista")}
                        >
                            <LuList aria-hidden="true" className="w-icono-md h-icono-md" />
                        </button>
                    </div>
                </div>

            </header>

            {vista === "tablero" ? (
                <GridProyecto proyectos={proyectosOrdenados} busqueda={busqueda.trim()} />
            ) : (
                <ListaProyectos proyectos={proyectosOrdenados} busqueda={busqueda.trim()} />
            )}
        </main>
    );
}
