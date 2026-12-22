import { formatearUltimoGuardado } from "@/lib/formatear-ultimo-guardado";

interface InformacionGuardadoProps {
    ultimoGuardado: string;
}

export const InformacionGuardado = ({
    ultimoGuardado,
}: InformacionGuardadoProps) => {
    return (
        <div className="flex min-w-0 flex-col items-center gap-separacion-2xs">
            <small className="max-w-full truncate estilo-nota-sm text-texto-secundario">
                Último guardado:{" "}
                <time dateTime={ultimoGuardado}>
                    {formatearUltimoGuardado(ultimoGuardado)}
                </time>
            </small>

            <small className="max-w-full truncate estilo-advertencia-sm text-advertencia-texto">
                Si sales sin guardar, pierdes tus cambios
            </small>
        </div>
    );
};