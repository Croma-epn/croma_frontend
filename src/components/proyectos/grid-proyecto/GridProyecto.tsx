import type { Proyecto } from "@/interfaces/proyecto/proyecto";
import { BotonProyecto } from "../boton-proyecto/BotonProyecto";
import { TarjetaProyecto } from "../tarjeta-proyecto/TarjetaProyecto";
import { EstadoVacioProyectos } from "../estado-vacio-proyectos/EstadoVacioProyectos";

export const GridProyecto = ({ proyectos, busqueda }: { proyectos: Proyecto[]; busqueda?: string }) => {
    return (
        <div className="grid [grid-template-columns:repeat(var(--croma-rejilla-columnas),minmax(0,1fr))] items-stretch gap-separacion-lg">
            <BotonProyecto />

            {proyectos.map((proyecto) => (
                <TarjetaProyecto key={proyecto.id} proyecto={proyecto} />
            ))}

            {proyectos.length === 0 && (
                <div className="col-span-full">
                    <EstadoVacioProyectos busqueda={busqueda} />
                </div>
            )}
        </div>
    );
}