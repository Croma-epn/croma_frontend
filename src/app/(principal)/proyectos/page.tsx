import { GridProyecto } from '@/components/proyectos/grid-proyecto/GridProyecto';
import { proyectosSeed } from '@/seed/proyectos.seed';
import { LuFolder } from 'react-icons/lu';

export default function ProyectosPagina() {
    const proyectos = proyectosSeed;
    const total = proyectos.length;

    return (
        <main className="mx-auto max-w-370 px-[clamp(20px,3vw,40px)] pt-10 pb-15 max-[760px]:px-4 max-[760px]:pt-7 max-[760px]:pb-10">
            <header className="mb-8 flex flex-col items-start gap-5 pt-2">
                <h1 className="font-titulo text-titulo leading-[1.1] font-extrabold tracking-tighter">
                    Mis proyectos
                </h1>

                <span className="inline-flex items-center gap-1 rounded-full bg-principal-suave px-2 py-1 text-nota font-bold text-principal">
                    <LuFolder aria-hidden="true" className="size-3" />
                    {total} {total === 1 ? "proyecto" : "proyectos"}
                </span>
            </header>

            <GridProyecto proyectos={proyectos} />
        </main>
    );
}
