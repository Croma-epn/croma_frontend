import type { ComponentPropsWithRef } from "react";
import type { IconType } from "react-icons";
import { LuInfo } from "react-icons/lu";

interface CampoFormularioBaseProps {
    etiqueta: string;
    icono: IconType;
    error?: string;
    aviso?: string;
    accion?: React.ReactNode;
    /** Cantidad actual de caracteres; maxLength proporciona el límite mostrado. */
    contador?: number;
}

export type CampoFormularioInputProps = CampoFormularioBaseProps & ComponentPropsWithRef<"input"> & {
    multilinea?: false;
};

type CampoFormularioTextareaProps = CampoFormularioBaseProps & ComponentPropsWithRef<"textarea"> & {
    multilinea: true;
};

export type CampoFormularioProps = CampoFormularioInputProps | CampoFormularioTextareaProps;

export const CampoFormulario = ({ etiqueta, icono: Icono, id, error, aviso, accion, contador, ...propiedades }: CampoFormularioProps) => {
    const mensaje = error || aviso;
    const descripcion = [
        propiedades["aria-describedby"],
        mensaje && id ? `${id}-mensaje` : undefined,
        contador !== undefined && id ? `${id}-contador` : undefined,
    ].filter(Boolean).join(" ") || undefined;

    const renderizarControl = () => {
        if (propiedades.multilinea) {
            const { multilinea, className, ...atributos } = propiedades;
            void multilinea;
            return <textarea {...atributos} id={id} aria-invalid={!!error} aria-describedby={descripcion}
                className={`campo min-h-alto-area-texto resize-y ${accion ? 'pr-relleno-4xl' : ''} ${className ?? ''}`} />;
        }

        const { multilinea, className, ...atributos } = propiedades;
        void multilinea;
        return <input {...atributos} id={id} aria-invalid={!!error} aria-describedby={descripcion}
            className={`campo h-alto-control-grande ${accion ? 'pr-relleno-4xl' : ''} ${className ?? ''}`} />;
    };

    // .field del prototipo: el mensaje siempre ocupa su línea, así aparecer o desaparecer no mueve nada.
    return (
        <div className="mb-margen-2xs grid gap-separacion-sm">
            <label htmlFor={id} className="inline-flex items-center gap-separacion-sm estilo-etiqueta-sm text-texto-fuerte">
                <Icono aria-hidden="true" className="size-icono-sm shrink-0 text-principal" />{etiqueta}
                {propiedades.required && <span aria-hidden="true" className="text-error">*</span>}
            </label>
            <div className="relative grid">
                {renderizarControl()}
                {accion}
            </div>
            {contador !== undefined && (
                <p id={id ? `${id}-contador` : undefined} className="estilo-cuerpo-sm text-texto-secundario">
                    {contador}{propiedades.maxLength !== undefined ? `/${propiedades.maxLength}` : ''} caracteres
                </p>
            )}
            <p id={id ? `${id}-mensaje` : undefined} role="status" className={`min-h-alto-mensaje estilo-cuerpo-sm ${error ? 'text-error' : 'text-advertencia-texto'}`}>
                {mensaje && !error && <LuInfo aria-hidden="true" className="mr-margen-xs inline-block size-icono-xs align-[calc(-2*var(--croma-ajuste-optico))] text-advertencia-icono" />}
                {error || (aviso && <span className="font-semi">{aviso}</span>)}
            </p>
        </div>
    );
};
