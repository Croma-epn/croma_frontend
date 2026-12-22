import { NamedElement } from "./NamedElement";
import type { InteractionFlowModel } from "./InteractionFlowModel";
import type { DomainModel } from "./DomainModel";

export class IFMLModel extends NamedElement {
    constructor(
        id: string,
        name: string,
        public readonly interactionFlowModel: InteractionFlowModel,
        public readonly domainModel: DomainModel,
    ) {
        super(id, name);
    }
}