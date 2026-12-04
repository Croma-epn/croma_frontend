import type { Proyecto } from "@/interfaces/proyecto/proyecto";
import { BotonProyecto } from "../boton-proyecto/BotonProyecto";
import { EstadoVacioProyectos } from "../estado-vacio-proyectos/EstadoVacioProyectos";
import { FilaProyecto } from "../fila-proyecto/FilaProyecto";

export const ListaProyectos = ({
    proyectos,
    busqueda,
    onEditar,
}: {
    proyectos: Proyecto[];
    busqueda?: string;
    onEditar: (proyecto: Proyecto) => void;
}) => {
    return (
        <div className="flex flex-col gap-separacion-lg">
            <BotonProyecto vista="lista" />

            {proyectos.map((proyecto) => (
                <FilaProyecto
                    key={proyecto.id}
                    proyecto={proyecto}
                    onEditar={() => onEditar(proyecto)}
                />
            ))}

            {proyectos.length === 0 && <EstadoVacioProyectos busqueda={busqueda} />}
        </div>
    );
};