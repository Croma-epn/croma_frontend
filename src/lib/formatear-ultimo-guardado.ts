const formatoUltimoGuardado = new Intl.DateTimeFormat("es-EC", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone: "America/Guayaquil",
});

export function formatearUltimoGuardado(fecha: string): string {
    return formatoUltimoGuardado.format(new Date(fecha));
}