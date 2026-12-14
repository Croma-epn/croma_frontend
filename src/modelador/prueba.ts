import { IFMLModel } from "./metamodelo/core/IFMLModel";
import { InteractionFlowModel } from "./metamodelo/core/InteractionFlowModel";
import { DomainModel } from "./metamodelo/core/DomainModel";
import { Window } from "./metamodelo/extensions/Window";
import { serializarIFMLModel } from "./xml/serializadores/serializarIFMLModel";
import { deserializarIFMLModel } from "./xml/deserializadores/deserializarIFMLModel";
import { deepStrictEqual, match, throws } from "node:assert/strict";
import { Pantalla } from "./metamodelo/croma/Pantalla";
import { Visual } from "./metamodelo/croma/Visual";

import { pantallaANodo } from "./adaptadores/reactflow/pantallaANodo";

// Crear los submodelos
const modeloInteraccion = new InteractionFlowModel(
    "ifm1",
    "Interacción",
);

const modeloDominio = new DomainModel("dm1", "Dominio");

// Crear las ventanas
const ventana1 = new Window("w1", "Inicio de sesión");

const ventana2 = new Window("w2", "Confirmar borrado");
ventana2.isModal = true;

const ventana3 = new Window("w3", "Recuperar contraseña");
ventana3.isNewWindow = true;

// Incorporar las ventanas
modeloInteraccion.interactionFlowModelElements.push(
    ventana1,
    ventana2,
    ventana3,
);

// Crear el modelo IFML
const modelo = new IFMLModel(
    "m1",
    "Croma",
    modeloInteraccion,
    modeloDominio,
);

// Serializar el modelo original
const xml = serializarIFMLModel(modelo);

console.log("XML generado:");
console.log(xml);

// Reconstruir el modelo desde XML
const modeloRecuperado = deserializarIFMLModel(xml);

console.log("Modelo recuperado:");
console.dir(modeloRecuperado, { depth: null });

// Comprobar que ambos modelos son equivalentes
deepStrictEqual(modeloRecuperado, modelo);

// Volver a serializar el modelo recuperado
const xmlRecuperado = serializarIFMLModel(modeloRecuperado);

// Comprobar que ambos documentos son idénticos
deepStrictEqual(xmlRecuperado, xml);

console.log("Prueba de ida y vuelta completada correctamente.");

// Crear la información visual
const visual = new Visual(250, 180);

// Crear una pantalla Croma
const pantalla = new Pantalla(
    "VC-01",
    "Inicio de sesión",
    "inicioSesion",
    visual,
);

console.dir(pantalla, { depth: null });

// Probar un modelo mixto sin perder la especialización Pantalla.
modeloInteraccion.interactionFlowModelElements.push(pantalla);
const xmlCroma = serializarIFMLModel(modelo);
console.log(xmlCroma);
match(xmlCroma, /<Pantalla\b/);
deepStrictEqual(deserializarIFMLModel(xmlCroma), modelo);

pantalla.visual = new Visual(-12.5, 0);
pantalla.isModal = true;
const xmlMovido = serializarIFMLModel(modelo);
deepStrictEqual(deserializarIFMLModel(xmlMovido), modelo);

for (const valor of ["", "NaN", "Infinity", "12px"]) {
    const invalido = xmlMovido.replace('coorX="-12.5"', `coorX="${valor}"`);
    throws(() => deserializarIFMLModel(invalido), /coorX/);
}

console.log("Pruebas de Pantalla completadas correctamente.");

// Transformar una pantalla de Croma en un nodo de React Flow
const nodoPantalla = pantallaANodo(pantalla);

console.log("Nodo de React Flow:");
console.dir(nodoPantalla, { depth: null });
