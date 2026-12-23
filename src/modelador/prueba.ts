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
import { agregarControl } from "./croma/agregarControl";

// Crear los submodelos
const modeloInteraccion = new InteractionFlowModel(
    "ifm1",
    "Interacción",
);

const modeloDominio = new DomainModel("dm1", "Dominio");

// Crear las pantallas
const pantalla1 = new Pantalla(
    "id-pantalla-02",
    "registro",
    "Registro",
    "VC-02",
    new Visual(750, 180),
);

const pantalla2 = new Pantalla(
    "id-pantalla-03",
    "confirmarBorrado",
    "Confirmar borrado",
    "VC-03",
    new Visual(250, 500),
);

pantalla2.isModal = true;

const pantalla3 = new Pantalla(
    "id-pantalla-04",
    "recuperarContrasena",
    "Recuperar contraseña",
    "VC-04",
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
    "id-pantalla-01",
    "inicioSesion",
    "Inicio de sesión",
    "VC-01",
    visual,
);

console.dir(pantalla, { depth: null });

// Probar un modelo mixto sin perder la especialización Pantalla.
modeloInteraccion.interactionFlowModelElements.push(pantalla);
const xmlCroma = serializarIFMLModel(modelo);
console.log(xmlCroma);
match(xmlCroma, /<Pantalla id="id-pantalla-01" name="inicioSesion" nombreNegocio="Inicio de sesión" codigo="VC-01"/);
const xmlAnterior = xmlCroma.replace(
    'name="inicioSesion" nombreNegocio="Inicio de sesión"',
    'name="Inicio de sesión" nombreTecnico="inicioSesion"',
);
deepStrictEqual(deserializarIFMLModel(xmlAnterior), modelo);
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
    "id-parrafo-01",
    "mensajeBienvenida",
    "Bienvenido al sistema de bibliotecas.",
);

const parrafo2 = new Parrafo(
    "id-parrafo-02",
    "instrucciones",
    "Ingresa tus credenciales para continuar.",
);

// Incorporar los párrafos a la pantalla
pantalla.viewElements.push(parrafo1, parrafo2);

console.dir(pantalla, { depth: null });

// Serializar el modelo con párrafos
const xmlConParrafos = serializarIFMLModel(modelo);
match(xmlConParrafos, /<Parrafo id="id-parrafo-01" name="mensajeBienvenida">Bienvenido al sistema de bibliotecas\.<\/Parrafo>/);

throws(() => deserializarIFMLModel(
    xmlConParrafos.replace("id-parrafo-01", "id-pantalla-01"),
), /repetido/);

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

// Los controles temporales no bloquean el guardado ni se eliminan del lienzo.
const campo = agregarControl(modelo, "texto", pantalla.id);
if (!campo.ok || !campo.formulario) throw new Error("No se creó el formulario.");
const formulario = campo.formulario;
deepStrictEqual(agregarControl(modelo, "seleccion", pantalla.id, formulario.id).ok, true);
deepStrictEqual(agregarControl(modelo, "boton", pantalla.id, formulario.id).ok, true);
deepStrictEqual(agregarControl(modelo, "boton", pantalla.id).ok, true);
const xmlMixto = serializarIFMLModel(modelo);
deepStrictEqual(xmlMixto, xmlConParrafos);
deepStrictEqual(deserializarIFMLModel(xmlMixto), modeloConParrafosRecuperado);
deepStrictEqual(pantalla.viewElements, [parrafo1, parrafo2, formulario]);
deepStrictEqual(pantalla.viewElementEvents.length, 1);
deepStrictEqual(formulario.viewComponentParts.length, 2);
deepStrictEqual(formulario.viewElementEvents.length, 1);

console.log(
    "Prueba de ida y vuelta con párrafos completada correctamente.",
);
