// Lee un token de croma-tokens desde el navegador, como token() y tokenMs() del prototipo. Solo funciona en el cliente.
const leer = (nombre: string) => getComputedStyle(document.documentElement).getPropertyValue(`--croma-${nombre}`).trim();

export const tokenNumero = (nombre: string) => parseFloat(leer(nombre));

export const tokenPx = (nombre: string) => {
    const valor = leer(nombre);
    return parseFloat(valor) * (valor.endsWith("rem") ? parseFloat(getComputedStyle(document.documentElement).fontSize) : 1);
};

export const tokenMs = (nombre: string) => {
    const valor = leer(nombre);
    return parseFloat(valor) * (valor.endsWith("ms") ? 1 : 1000);
};
