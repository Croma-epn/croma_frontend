import { Window } from "./metamodelo/extensions/Window";

const ventana1 = new Window("w1", "Inicio de sesión");

const ventana2 = new Window("w2", "Confirmar borrado");

ventana2.isModal = true;

console.log(ventana1);
console.log(ventana2);