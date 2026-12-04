export type OrdenProyectos = "recientes" | "antiguos";

const clave = "croma:orden-proyectos";

export function leerOrdenProyectos(): OrdenProyectos {
    try {
        return sessionStorage.getItem(clave) === "antiguos" ? "antiguos" : "recientes";
    } catch {
        return "recientes";
    }
}

export function guardarOrdenProyectos(orden: OrdenProyectos): void {
    try {
        sessionStorage.setItem(clave, orden);
    } catch {
        // El orden sigue activo mientras la página esté abierta.
    }
}

export function limpiarOrdenProyectos(): void {
    try {
        sessionStorage.removeItem(clave);
    } catch {
        // El cierre de sesión continúa aunque el almacenamiento esté bloqueado.
    }
}
