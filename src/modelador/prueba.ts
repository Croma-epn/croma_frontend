import { IFMLModel } from "./metamodelo/core/IFMLModel";
import { InteractionFlowModel } from "./metamodelo/core/InteractionFlowModel";
import { DomainModel } from "./metamodelo/core/DomainModel";
import { serializarIFMLModel } from "./xml/serializadores/serializarIFMLModel";
import { deserializarIFMLModel } from "./xml/deserializadores/deserializarIFMLModel";
import { deepStrictEqual, match, throws } from "node:assert/strict";
import { Pantalla } from "./metamodelo/croma/Pantalla";
import { Visual } from "./metamodelo/croma/Visual";

import { pantallaANodo } from "./adaptadores/reactflow/pantallaANodo";
import { Parrafo } from "./metamodelo/croma/Parrafo";

// Crear los submodelos
const modeloInteraccion = new InteractionFlowModel(
    "ifm1",
    "Interacción",
);

const modeloDominio = new DomainModel("dm1", "Dominio");

// Crear las pantallas
const pantalla1 = new Pantalla(
    "VC-02",
    "Registro",
    "registro",
    new Visual(750, 180),
);

const pantalla2 = new Pantalla(
    "VC-03",
    "Confirmar borrado",
    "confirmarBorrado",
    new Visual(250, 500),
);

pantalla2.isModal = true;

const pantalla3 = new Pantalla(
    "VC-04",
    "Recuperar contraseña",
    "recuperarContrasena",
    new Visual(750, 500),
);

pantalla3.isNewWindow = true;

// Incorporar las pantallas
modeloInteraccion.interactionFlowModelElements.push(
    pantalla1,
    pantalla2,
    pantalla3,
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


// --------------------------
// Crear los párrafos
const parrafo1 = new Parrafo(
    "P-01",
    "Bienvenida",
    "mensajeBienvenida",
    "Bienvenido al sistema de bibliotecas.",
);

const parrafo2 = new Parrafo(
    "P-02",
    "Instrucciones",
    "instrucciones",
    "Ingresa tus credenciales para continuar.",
);

// Incorporar los párrafos a la pantalla
pantalla.viewElements.push(parrafo1, parrafo2);

console.dir(pantalla, { depth: null });

// Serializar el modelo con párrafos
const xmlConParrafos = serializarIFMLModel(modelo);

console.log("XML con párrafos:");
console.log(xmlConParrafos);

// Reconstruir el modelo completo
const modeloConParrafosRecuperado =
    deserializarIFMLModel(xmlConParrafos);

console.log("Modelo recuperado con párrafos:");
console.dir(modeloConParrafosRecuperado, { depth: null });

// Comprobar la equivalencia de los modelos
deepStrictEqual(modeloConParrafosRecuperado, modelo);

// Comprobar la equivalencia del XML
const xmlConParrafosRecuperado =
    serializarIFMLModel(modeloConParrafosRecuperado);

deepStrictEqual(xmlConParrafosRecuperado, xmlConParrafos);

console.log(
    "Prueba de ida y vuelta con párrafos completada correctamente.",
);