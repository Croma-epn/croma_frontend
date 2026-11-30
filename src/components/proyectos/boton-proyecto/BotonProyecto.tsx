import Link from "next/link";

export const BotonProyecto = () => {
    return (
        <Link
            href="/proyecto/crear"
            className="relative flex min-h-47.5 flex-col items-start justify-center overflow-hidden
            rounded-tarjeta border border-principal bg-principal p-4 text-superficie
            transition-[filter,box-shadow] duration-150 hover:brightness-107
            hover:shadow-tarjeta focus-visible:outline-3 focus-visible:outline-offset-2
            focus-visible:outline-principal"
        >
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -bottom-20 size-47.5 rounded-full border
                border-superficie/12 shadow-[0_0_0_24px_#ffffff08,0_0_0_45px_#ffffff08]"
            />

            <span
                aria-hidden="true"
                className="relative mt-2 mb-4 grid size-10 place-items-center rounded-tarjeta
                bg-superficie/12 text-seccion leading-none text-panel-texto"
            >
                +
            </span>

            <span className="relative font-titulo text-destacado font-extrabold tracking-tight">
                Crear proyecto
            </span>
        </Link>
    );
}
