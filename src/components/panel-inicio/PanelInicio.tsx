import Image from "next/image";

// Clases de .auth-aside y de la demo del prototipo (croma-tokens/design-system/RECETAS.md, «Acceso»).
const cuerpo = "fill-diagrama-fondo stroke-blanco-medio [stroke-width:var(--croma-diagrama-trazo-fino)] [filter:drop-shadow(var(--croma-sombra-diagrama))]";
const puerto = "fill-oscuro-fondo stroke-oscuro-acento [stroke-width:var(--croma-diagrama-trazo-grueso)]";
// Contenido de una pantalla de la demo, desplazado a su posición (x, y).
const Contenido = ({ x, y }: { x: number; y: number }) => (
    <>
        <rect x={x + 9} y={y + 10} width="76" height="9" rx="4.5" className="fill-diagrama-cabecera" />
        <circle cx={x + 16} cy={y + 14.5} r="2" className="fill-oscuro-acento" />
        <rect x={x + 9} y={y + 28} width="66" height="6" rx="3" className="fill-blanco-medio" />
        <rect x={x + 9} y={y + 39} width="86" height="6" rx="3" className="fill-blanco-suave" />
        <rect x={x + 9} y={y + 50} width="52" height="6" rx="3" className="fill-blanco-suave" />
        <rect x={x + 9} y={y + 61} width="34" height="8" rx="4" className="fill-oscuro-acento opacity-(--croma-opacidad-diagrama)" />
    </>
);

export const PanelInicio = () => {
    return (
        <aside className="relative flex flex-col justify-start overflow-hidden bg-oscuro-fondo [padding:var(--croma-relleno-4xl)_clamp(var(--croma-relleno-2xl),var(--croma-relleno-acceso-fluido),var(--croma-relleno-8xl))] text-texto-invertido before:pointer-events-none before:absolute before:right-(--croma-decoracion-desfase-lg-x) before:bottom-(--croma-decoracion-desfase-lg-y) before:h-(--croma-decoracion-circulo-lg) before:w-(--croma-decoracion-circulo-lg) before:rounded-full before:border before:border-blanco-suave before:shadow-halo-amplio before:content-[''] after:pointer-events-none after:absolute after:top-(--croma-decoracion-circulo-md-y) after:right-(--croma-decoracion-circulo-md-x) after:h-(--croma-decoracion-circulo-md) after:w-(--croma-decoracion-circulo-md) after:rounded-full after:border after:border-blanco-suave after:shadow-halo after:content-[''] max-celular:hidden">
            <div className="flex items-center gap-separacion-md">
                <span aria-hidden="true" className="relative grid size-caja-md place-items-center overflow-hidden rounded-tarjeta bg-superficie shadow-boton">
                    <Image src="/icon.png" alt="" fill sizes="auto" className="object-cover [border-radius:inherit]" />
                </span>
                <div>
                    <p className="estilo-titulo-lg tracking-subtitulo">Croma</p>
                    <p className="mt-(--croma-ajuste-optico) estilo-cuerpo-sm text-panel-subtitulo">Modelador de interacción</p>
                </div>
            </div>
            <div className="relative z-1 m-auto w-full max-w-ancho-texto-acceso text-center">
                <h2 className="mx-auto my-margen-lg max-w-ancho-titulo-acceso estilo-display tracking-titulo">
                    Diseña el flujo, no solo las pantallas.
                </h2>
                <div aria-hidden="true" className="mx-auto mt-margen-sm mb-margen-2xl [max-width:min(var(--croma-ancho-demo),var(--croma-ancho-demo-max))]">
                    {/* Un cursor arrastra una pantalla y la conecta con otra. */}
                    <svg viewBox="0 0 360 236" className="block h-auto w-full">
                        <path pathLength="1" d="M172,154 C192,154 198,90 220,90" className="fill-none stroke-oscuro-acento [stroke-width:var(--croma-diagrama-trazo-linea)] [stroke-linecap:round] [stroke-dasharray:1] [stroke-dashoffset:0] [animation:demoLine_var(--croma-duracion-demo)_linear_infinite] motion-reduce:animate-none" />
                        <g>
                            <rect x="216" y="52" width="112" height="76" rx="10" className={cuerpo} />
                            <Contenido x={216} y={52} />
                            <path d="M216 90 L205 84.5 L205 95.5 Z" className="fill-oscuro-acento [animation:demoArrow_var(--croma-duracion-demo)_linear_infinite] motion-reduce:animate-none" />
                            <circle cx="216" cy="90" r="4.5" className={`${puerto} [animation:demoPortB_var(--croma-duracion-demo)_linear_infinite] motion-reduce:animate-none`} />
                        </g>
                        <g className="[transform:translate(64px,116px)] [animation:demoScreenA_var(--croma-duracion-demo)_var(--croma-curva-demo)_infinite] motion-reduce:animate-none">
                            <rect x="-5" y="-5" width="122" height="86" rx="12" className="fill-none stroke-oscuro-acento [stroke-width:var(--croma-diagrama-trazo-medio)] [stroke-dasharray:var(--croma-diagrama-punteado)] [stroke-linecap:round] opacity-(--croma-opacidad-diagrama) [animation:demoAnts_var(--croma-duracion-hormigas)_linear_infinite] motion-reduce:animate-none" />
                            <rect x="0" y="0" width="112" height="76" rx="10" className={cuerpo} />
                            <Contenido x={0} y={0} />
                            <circle cx="112" cy="38" r="4.5" className={`${puerto} [animation:demoPortA_var(--croma-duracion-demo)_linear_infinite] motion-reduce:animate-none`} />
                        </g>
                        <g className="opacity-0 [transform-box:fill-box] [transform-origin:top_left] [filter:drop-shadow(var(--croma-sombra-cursor))] [animation:demoCursor_var(--croma-duracion-demo)_var(--croma-curva-demo)_infinite] motion-reduce:animate-none">
                            <path d="M0 0 L0 16.9 L4.3 13.2 L6.9 19.3 L10.2 17.9 L7.6 11.9 L13.2 11.4 Z" className="fill-superficie stroke-diagrama-contorno [stroke-width:var(--croma-diagrama-trazo-medio)] [stroke-linejoin:round]" />
                        </g>
                    </svg>
                </div>
                <p className="inline-block estilo-etiqueta-sm tracking-mayusculas text-principal-tenue uppercase">Modela. Conecta. Valida.</p>
                <p className="mx-auto my-margen-lg max-w-ancho-parrafo-acceso estilo-parrafo-md text-panel-texto">
                    Arrastra pantallas al lienzo, conéctalas con flechas y define la navegación completa de tu producto. Croma convierte tu modelo en un prototipo navegable — sin escribir una sola línea de código.
                </p>
            </div>
        </aside>
    );
};
