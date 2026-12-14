import { deserializarIFMLModel } from "./xml/deserializadores/deserializarIFMLModel";
import { modeloANodos } from "./adaptadores/reactflow/modeloANodos";

// Simular el XML recibido desde el backend
const xml = `
<IFMLModel id="m1" name="Sistema de biblioteca">
    <InteractionFlowModel id="ifm1" name="Interacción">

        <Pantalla
            id="VC-01"
            name="Inicio de sesión"
            nombreTecnico="inicioSesion"
            coorX="250"
            coorY="180"/>

        <Pantalla
            id="VC-02"
            name="Registro de usuario"
            nombreTecnico="registroUsuario"
            coorX="750"
            coorY="180"/>

        <Pantalla
            id="VC-03"
            name="Recuperar contraseña"
            nombreTecnico="recuperarContrasena"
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