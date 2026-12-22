import { deserializarIFMLModel } from "./xml/deserializadores/deserializarIFMLModel";
import { modeloANodos } from "./adaptadores/reactflow/modeloANodos";

// Simular el XML recibido desde el backend
const xml = `
<IFMLModel id="m1" name="Sistema de biblioteca">
    <InteractionFlowModel id="ifm1" name="Interacción">

        <Pantalla
            id="id-pantalla-01"
            codigo="VC-01"
            name="inicioSesion"
            nombreNegocio="Inicio de sesión"
            coorX="250"
            coorY="180"/>

        <Pantalla
            id="id-pantalla-02"
            codigo="VC-02"
            name="registroUsuario"
            nombreNegocio="Registro de usuario"
            coorX="750"
            coorY="180"/>

        <Pantalla
            id="id-pantalla-03"
            codigo="VC-03"
            name="recuperarContrasena"
            nombreNegocio="Recuperar contraseña"
            coorX="250"
            coorY="500"/>

    </InteractionFlowModel>

    <DomainModel id="dm1" name="Dominio"/>
</IFMLModel>
`;

// Reconstruir el metamodelo
const modelo = deserializarIFMLModel(xml);

// Obtener los nodos de React Flow
const nodos = modeloANodos(modelo);

console.log("Nodos de React Flow:");
console.dir(nodos, { depth: null });