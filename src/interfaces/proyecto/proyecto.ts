export interface Proyecto {
    id: number;
    nombre: string;
    descripcion: string;
    portada: string | null;
    actualizado_en: string;
    cantidad_pantallas: number;
}

export interface ProyectoApi extends Omit<Proyecto, "cantidad_pantallas"> {
    num_pantallas: number;
    creado_en: string;
}

export interface DatosCrearProyecto {
    nombre: string;
    descripcion?: string;
    portada?: File;
}

export interface RespuestaCrearProyecto {
    mensaje: string;
    proyecto: {
        id: number;
    };
}

export interface RespuestaListarProyectos {
    total: number;
    resultados: number;
    proyectos: ProyectoApi[];
}