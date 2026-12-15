export interface ElementoXML {
    readonly tagName: string;
    readonly childElementCount: number;
    readonly children: Iterable<ElementoXML>;
    readonly textContent: string | null;

    getAttribute(nombre: string): string | null;
}

export function leerAtributoObligatorio(
    elemento: ElementoXML,
    atributo: string,
): string {
    const valor = elemento.getAttribute(atributo);

    if (valor === null) {
        throw new Error(
            `El elemento ${elemento.tagName} requiere el atributo ${atributo}.`,
        );
    }

    return valor;
}

export function leerBooleano(
    elemento: ElementoXML,
    atributo: string,
    valorPredeterminado: boolean = false,
): boolean {
    const valor = elemento.getAttribute(atributo);

    if (valor === null) {
        return valorPredeterminado;
    }

    switch (valor.trim()) {
        case "true":
        case "1":
            return true;

        case "false":
        case "0":
            return false;

        default:
            throw new Error(
                `El atributo ${atributo} de ${elemento.tagName} tiene un valor booleano inválido: ${valor}.`,
            );
    }
}