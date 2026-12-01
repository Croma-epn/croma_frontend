export type VistaProyectos = "tablero" | "lista";

const clave = "croma:vista-proyectos";

export function leerVistaProyectos(): VistaProyectos {
    try {
        return sessionStorage.getItem(clave) === "lista" ? "lista" : "tablero";
    } catch {
        return "tablero";
    }
}

export function guardarVistaProyectos(vista: VistaProyectos): void {
    try {
        sessionStorage.setItem(clave, vista);
    } catch {
        // La vista sigue activa en memoria hasta que se recargue la página.
    }
}

export function limpiarVistaProyectos(): void {
    try {
        sessionStorage.removeItem(clave);
    } catch {
        // El cierre de sesión debe continuar aunque el almacenamiento esté bloqueado.
    }
}
