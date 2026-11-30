export interface Proyecto {
    id: number;
    nombre: string;
    descripcion: string;
    portada: string | null;
    actualizado_en: string;
    cantidad_pantallas: number;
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