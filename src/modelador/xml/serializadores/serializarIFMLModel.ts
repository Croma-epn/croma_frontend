import { create } from "xmlbuilder2";
import type { IFMLModel } from "../../metamodelo/core/IFMLModel";
import { serializarNamedElement } from "./serializarNamedElement";
import { serializarInteractionFlowModel } from "./serializarInteractionFlowModel";
import { serializarDomainModel } from "./serializarDomainModel";

export function serializarIFMLModel(modelo: IFMLModel): string {
    const documento = create();

    const raiz = documento.ele("IFMLModel");

    serializarNamedElement(raiz, modelo);

    serializarInteractionFlowModel(raiz, modelo.interactionFlowModel);
    serializarDomainModel(raiz, modelo.domainModel);

    return documento.end({
        prettyPrint: true,
        headless: true,
    });
}