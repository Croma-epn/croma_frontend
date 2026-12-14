import { IFMLModel } from "./metamodelo/core/IFMLModel";
import { InteractionFlowModel } from "./metamodelo/core/InteractionFlowModel";
import { DomainModel } from "./metamodelo/core/DomainModel";
import { Window } from "./metamodelo/extensions/Window";

// Crear el modelo de interacción
const modeloInteraccion = new InteractionFlowModel(
    "ifm1",
    "Interacción",
);

// Crear el modelo de dominio
const modeloDominio = new DomainModel("dm1", "Dominio");

// Crear las ventanas
const ventana1 = new Window("w1", "Inicio de sesión");

const ventana2 = new Window("w2", "Confirmar borrado");
ventana2.isModal = true;

// Incorporar las ventanas al modelo de interacción
modeloInteraccion.interactionFlowModelElements.push(
    ventana1,
    ventana2,
);

// Crear el modelo IFML
const modelo = new IFMLModel(
    "m1",
    "Croma",
    modeloInteraccion,
    modeloDominio,
);

// Inspeccionar el modelo completo
console.dir(modelo, { depth: null });
