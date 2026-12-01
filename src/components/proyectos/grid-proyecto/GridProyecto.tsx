import type { Proyecto } from "@/interfaces/proyecto/proyecto";
import { BotonProyecto } from "../boton-proyecto/BotonProyecto";
import { TarjetaProyecto } from "../tarjeta-proyecto/TarjetaProyecto";
import { EstadoVacioProyectos } from "../estado-vacio-proyectos/EstadoVacioProyectos";

export const GridProyecto = ({ proyectos, busqueda }: { proyectos: Proyecto[]; busqueda?: string }) => {
    return (
        <div className="grid grid-cols-5 items-stretch gap-4 max-[1240px]:grid-cols-4 max-[1100px]:grid-cols-3 max-[760px]:grid-cols-1">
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