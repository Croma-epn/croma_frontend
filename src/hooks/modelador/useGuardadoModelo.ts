import { useCallback, useContext, useEffect, useRef, type RefObject } from "react";
import { guardarModelo } from "@/actions/proyecto/guardar-modelo";
import type { EstadoGuardado } from "@/components/modelador/guardado/BotonGuardar";
import { ProyectoAbiertoContexto } from "@/components/proyecto/proyecto-abierto/ProveedorProyectoAbierto";
import { tokenMs } from "@/lib/tokens";
import type { IFMLModel } from "@/modelador/metamodelo/core/IFMLModel";
import { serializarIFMLModel } from "@/modelador/xml/serializadores/serializarIFMLModel";

// Coordina las ediciones del lienzo, el guardado manual y los avisos del encabezado.
export function useGuardadoModelo(idProyecto: string, modelo: RefObject<IFMLModel>) {
    const contexto = useContext(ProyectoAbiertoContexto);

    const setProyecto = contexto?.setProyectoAbierto;

    const errorGuardado =
        contexto?.proyectoAbierto?.id === idProyecto &&
        contexto.proyectoAbierto.estadoGuardado === "error";

    // Al abrir el proyecto, ambas versiones representan el XML recibido del servidor.
    // Estos contadores son locales y permiten detectar cambios sin serializar cada edición.
    const versionActual = useRef(0);
    const versionGuardada = useRef(0);

    // Las referencias conservan su valor entre renderizados sin provocar uno nuevo.
    const guardando = useRef(false);
    const aviso = useRef<number | undefined>(undefined);
    const activo = useRef(false);

    const publicar = useCallback((estado: EstadoGuardado, fecha?: string) => {
        // Si el estudiante vuelve a editar, el aviso de éxito anterior ya no debe
        // devolver el botón a "sin cambios" cuando termine su temporizador.
        window.clearTimeout(aviso.current);
        setProyecto?.((actual) => {
            if (actual?.id !== idProyecto) return actual;
            if (actual.estadoGuardado === estado && !fecha) return actual;
            return {
                ...actual,
                estadoGuardado: estado,
                actualizado_en: fecha ?? actual.actualizado_en,
            };
        });
    }, [idProyecto, setProyecto]);

    // Sin una fecha nueva, mostramos la confirmación y conservamos la del último guardado.
    const confirmar = useCallback((fecha?: string) => {
        publicar("guardado", fecha);
        aviso.current = window.setTimeout(() => publicar("sin-cambios"), tokenMs("duracion-aviso"));
    }, [publicar]);

    /**
     * Cada edición que deba guardarse pasa por aquí. La operación debe devolver
     * ok: true solo si modificó el modelo. El tipo T conserva el resultado completo
     * para que el lienzo pueda usarlo, por ejemplo, para seleccionar el nuevo control.
     */
    function modificarModelo<T extends { ok: boolean }>(operacion: (modelo: IFMLModel) => T): T {
        const resultado = operacion(modelo.current);
        if (resultado.ok) {
            versionActual.current++;
            // Durante una petición seguimos contando ediciones y mantenemos "Guardando…".
            if (!guardando.current) publicar("con-cambios");
        }
        return resultado;
    }

    const manejarGuardado = useCallback(async () => {
        // El botón y el atajo comparten este bloqueo para evitar peticiones simultáneas.
        if (!activo.current || guardando.current) return;

        // Capturamos la versión antes de enviar el XML porque puede cambiar durante el await.
        const versionEnviada = versionActual.current;
        if (versionEnviada === versionGuardada.current) {
            // Sin cambios, confirmamos de inmediato y evitamos tanto la serialización como el PUT.
            confirmar();
            return;
        }

        guardando.current = true;
        publicar("guardando");
        try {
            const xml = serializarIFMLModel(modelo.current);
            const resultado = await guardarModelo(idProyecto, xml);
            // El estudiante pudo salir del proyecto mientras esperaba la respuesta.
            if (!activo.current) return;
            if (resultado.estado !== "guardado") {
                // La versión guardada queda intacta para poder reintentar.
                publicar("error");
                return;
            }

            // Si enviamos la versión 2 y el estudiante ya editó la 3, actualizamos
            // la fecha del guardado de la 2 y dejamos la 3 pendiente.
            versionGuardada.current = versionEnviada;
            if (versionActual.current === versionEnviada) confirmar(resultado.actualizado_en);
            else publicar("con-cambios", resultado.actualizado_en);
        } catch {
            publicar("error");
        } finally {
            guardando.current = false;
        }
    }, [confirmar, idProyecto, modelo, publicar]);

    useEffect(() => {
        // El encabezado recibe por contexto la misma función que usa el atajo del lienzo.
        activo.current = true;
        setProyecto?.((actual) => actual?.id === idProyecto
            ? { ...actual, onGuardar: manejarGuardado }
            : actual);

        return () => {
            // Al salir, cancelamos el aviso y retiramos solo la función de este lienzo.
            activo.current = false;
            window.clearTimeout(aviso.current);
            setProyecto?.((actual) => actual?.onGuardar === manejarGuardado
                ? { ...actual, onGuardar: undefined }
                : actual);
        };
    }, [idProyecto, manejarGuardado, setProyecto]);

    return {
        modificarModelo,
        manejarGuardado,
        errorGuardado,
    };
}
