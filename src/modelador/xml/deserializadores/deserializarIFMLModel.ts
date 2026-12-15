import { create } from "xmlbuilder2";
import { IFMLModel } from "../../metamodelo/core/IFMLModel";
import type { InteractionFlowModel } from "../../metamodelo/core/InteractionFlowModel";
import type { DomainModel } from "../../metamodelo/core/DomainModel";
import { leerAtributoObligatorio } from "./atributos";
import { deserializarInteractionFlowModel } from "./deserializarInteractionFlowModel";
import { deserializarDomainModel } from "./deserializarDomainModel";

export function deserializarIFMLModel(xml: string): IFMLModel {
    const documento = create(
        { skipWhitespaceOnlyText: false },
        xml,
    ).root().node.ownerDocument;

    if (!documento) {
        throw new Error("No se pudo obtener el documento XML.");
    }

    const raiz = documento.documentElement;

    if (!raiz || raiz.tagName !== "IFMLModel") {
        throw new Error("El documento debe tener una raíz IFMLModel.");
    }

    const ids = new Set<string>();
    const elementos = documento.getElementsByTagName("*");
    for (let i = 0; i < elementos.length; i++) {
        const valor = elementos.item(i)?.getAttribute("id");
        if (valor == null) continue;
        if (!valor.trim() || ids.has(valor)) {
            throw new Error("El modelo contiene un identificador vacío o repetido.");
        }
        ids.add(valor);
    }

    const id = leerAtributoObligatorio(raiz, "id");
    const nombre = leerAtributoObligatorio(raiz, "name");

    let modeloInteraccion: InteractionFlowModel | undefined;
    let modeloDominio: DomainModel | undefined;

    for (const hijo of raiz.children) {
        switch (hijo.tagName) {
            case "InteractionFlowModel": {
                if (modeloInteraccion) {
                    throw new Error(
                        "Solo puede existir un InteractionFlowModel.",
                    );
                }

                modeloInteraccion = deserializarInteractionFlowModel(hijo);
                break;
            }

            case "DomainModel": {
                if (modeloDominio) {
                    throw new Error(
                        "Solo puede existir un DomainModel.",
                    );
                }

                modeloDominio = deserializarDomainModel(hijo);
                break;
            }

            default:
                throw new Error(
                    `Elemento no soportado dentro de IFMLModel: ${hijo.tagName}.`,
                );
        }
    }

    if (!modeloInteraccion) {
        throw new Error("El modelo requiere un InteractionFlowModel.");
    }

    if (!modeloDominio) {
        throw new Error("El modelo requiere un DomainModel.");
    }

    return new IFMLModel(
        id,
        nombre,
        modeloInteraccion,
        modeloDominio,
    );
}