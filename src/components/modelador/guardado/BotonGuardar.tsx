import {
    LuSave,
    LuLoaderCircle,
    LuCheck,
    LuCircleAlert,
} from "react-icons/lu";

export type EstadoGuardado =
    | "sin-cambios"
    | "con-cambios"
    | "guardando"
    | "guardado"
    | "error";

interface BotonGuardarProps {
    estado: EstadoGuardado;
    onGuardar: () => void;
}

const configuracionGuardado = {
    "sin-cambios": {
        texto: "Guardar",
        icono: LuSave,
        clase: "boton-secundario",
    },
    "con-cambios": {
        texto: "Guardar",
        icono: LuSave,
        clase: "boton-primario",
    },
    guardando: {
        texto: "Guardando…",
        icono: LuLoaderCircle,
        clase: "boton-secundario",
    },
    guardado: {
        texto: "Ya todo está guardado",
        icono: LuCheck,
        clase: "border-exito-borde bg-exito-fondo text-exito-texto",
    },
    error: {
        texto: "No se pudo guardar",
        icono: LuCircleAlert,
        clase: "border-error-borde bg-error-suave text-error",
    },
};

export const BotonGuardar = ({
    estado,
    onGuardar,
}: BotonGuardarProps) => {
    const { texto, icono: Icono, clase } = configuracionGuardado[estado];

    const guardando = estado === "guardando";

    return (
        <button
            type="button"
            onClick={onGuardar}
            disabled={guardando}
            aria-busy={guardando}
            aria-live="polite"
            title="Guardar (Ctrl+S / Cmd+S)"
            className={`boton boton-sm flex-none h-alto-control-mini py-0 px-relleno-sm ${clase}`}
        >
            <span className="grid justify-items-center">
                <span className="[grid-area:1_/_1] inline-flex items-center gap-separacion-sm whitespace-nowrap">
                    <Icono
                        data-testid={
                            estado === "sin-cambios" || estado === "con-cambios"
                                ? "icono-guardar"
                                : `icono-${estado}`
                        }
                        aria-hidden="true"
                        className={`size-icono-sm ${guardando
                            ? "[animation:spin_var(--croma-duracion-giro)_linear_infinite]"
                            : ""
                            }`}
                    />
                    {texto}
                </span>

                <span
                    aria-hidden="true"
                    className="[grid-area:1_/_1] invisible inline-flex items-center gap-separacion-sm whitespace-nowrap max-celular:hidden"
                >
                    <LuCheck className="size-icono-sm" />
                    Ya todo está guardado
                </span>
            </span>
        </button>
    );
};
