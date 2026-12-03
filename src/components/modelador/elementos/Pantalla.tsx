import { Smartphone } from "lucide-react";

interface PantallaProps {
    codigo: string;
    nombre: string;
    seleccionada?: boolean;
}

// .screen-node y .node-head del prototipo (croma-tokens/design-system/RECETAS.md, «Pantalla en el lienzo»).
export const Pantalla = ({ codigo, nombre, seleccionada = false }: PantallaProps) => {
    return (
        <div
            className={`min-h-(--croma-nodo-alto-min) w-(--croma-nodo-ancho) rounded-tarjeta bg-superficie px-relleno-md py-relleno-sm [transition:border-color_var(--croma-duracion-rapida),box-shadow_var(--croma-duracion-rapida)]
                ${seleccionada
                    ? "[border:var(--croma-borde-seleccion)_solid_var(--croma-color-principal)] [box-shadow:var(--croma-anillo-seleccion),var(--croma-sombra-elevada)]"
                    : "border border-lienzo-borde shadow-reposo hover:border-principal hover:shadow-elevada"
                }`}
        >
            <div className="flex h-(--croma-nodo-cabecera) items-center gap-separacion-sm border-b border-b-borde bg-fondo [margin:calc(-1_*_var(--croma-margen-sm))_calc(-1_*_var(--croma-margen-md))_var(--croma-nodo-cabecera-separacion)] py-0 pr-relleno-sm pl-relleno-md [border-radius:calc(var(--croma-radio-tarjeta)_-_var(--croma-borde))_calc(var(--croma-radio-tarjeta)_-_var(--croma-borde))_0_0]">
                <Smartphone aria-hidden="true" className="size-icono-md shrink-0 text-principal" />
                <p className="m-0 min-w-0 flex-1 truncate estilo-etiqueta-sm [letter-spacing:0] text-texto" title={nombre}>
                    {nombre}
                </p>
                <p className="shrink-0 whitespace-nowrap estilo-nota-sm text-texto-secundario">
                    {codigo}
                </p>
            </div>
        </div>
    );
};
