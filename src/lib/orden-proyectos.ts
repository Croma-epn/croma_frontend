export type OrdenProyectos = "recientes" | "antiguos";

const clave = "croma:orden-proyectos";

export function leerOrdenProyectos(): OrdenProyectos {
    try {
        return localStorage.getItem(clave) === "antiguos" ? "antiguos" : "recientes";
    } catch {
        return "recientes";
    }
}

export function guardarOrdenProyectos(orden: OrdenProyectos): void {
    try {
        localStorage.setItem(clave, orden);
    } catch {
        // El orden sigue activo mientras la página esté abierta.
    }
}
