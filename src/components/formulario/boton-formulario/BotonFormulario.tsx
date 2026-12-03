import type { ComponentPropsWithRef } from "react";

interface BotonFormularioProps extends ComponentPropsWithRef<"button"> {
    anchoCompleto?: boolean;
}

export const BotonFormulario = ({ children, anchoCompleto = true, className, type = "submit", ...propiedades }: BotonFormularioProps) => (
    <button {...propiedades} type={type} className={`boton boton-primario ${anchoCompleto ? 'boton-bloque' : ''} ${className ?? ''}`}>
        {children}
    </button>
);
