import Link from 'next/link';

// Solo el encabezado sigue al prototipo (.page y .page-heading de RECETAS.md); el listado es la HU06.
export default function ProyectosPagina() {
    return (
        <main className="mx-auto max-w-ancho-pagina [padding:var(--croma-relleno-4xl)_clamp(var(--croma-relleno-xl),var(--croma-relleno-pagina-fluido),var(--croma-relleno-4xl))_var(--croma-relleno-6xl)] [animation:fadeIn_var(--croma-duracion-normal)_var(--croma-curva)] max-celular:px-relleno-lg max-celular:pt-relleno-2xl max-celular:pb-relleno-4xl">
            <div className="mb-margen-3xl flex flex-wrap items-end justify-between gap-separacion-xl max-celular:flex-col max-celular:items-start">
                <h1 className="my-margen-sm inline-flex items-center gap-separacion-sm estilo-titulo-2xl tracking-titulo">Mis proyectos</h1>
            </div>
            <Link href="/proyecto/crear" className="boton boton-primario">Crear proyecto</Link>
        </main>
    );
}
