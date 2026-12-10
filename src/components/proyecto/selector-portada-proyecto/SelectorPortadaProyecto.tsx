import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ChangeEvent } from "react";
import { LuImage, LuInfo } from "react-icons/lu";
import { MAX_PORTADA_MB } from "@/lib/limites-proyecto";

const formatos = new Map([
    ["jpg", "image/jpeg"],
    ["jpeg", "image/jpeg"],
    ["png", "image/png"],
    ["webp", "image/webp"],
]);

interface SelectorPortadaProyectoProps {
    id: string;
    portada: string | File | null;
    onCambiar: (archivo: File | null) => void;
    modo: "crear" | "editar";
    avisoServidor?: string;
}

function VistaPreviaArchivo({ archivo }: { archivo: File }) {
    const asignarImagen = useCallback((imagen: HTMLImageElement | null) => {
        if (!imagen) return;

        const url = URL.createObjectURL(archivo);
        imagen.src = url;
        return () => URL.revokeObjectURL(url);
    }, [archivo]);

    // La vista previa local usa una URL temporal del navegador.
    // eslint-disable-next-line @next/next/no-img-element
    return <img ref={asignarImagen} alt={`Vista previa de la portada: ${archivo.name}`} className="absolute inset-0 size-full object-cover" />;
}

export function SelectorPortadaProyecto({ id, portada, onCambiar, modo, avisoServidor }: SelectorPortadaProyectoProps) {
    const [avisoLocal, setAvisoLocal] = useState("");
    const seleccionActual = useRef(0);
    const aviso = avisoLocal || avisoServidor;
    const ayudaId = `${id}-ayuda`;
    const avisoId = `${id}-advertencia`;
    const dimensiones = modo === "editar"
        ? "h-(--croma-portada-vista-alto-amplio) w-(--croma-portada-vista-ancho-amplio)"
        : "h-(--croma-portada-vista-alto) w-(--croma-portada-vista-ancho)";

    useEffect(() => () => { seleccionActual.current += 1; }, []);

    async function seleccionarPortada(evento: ChangeEvent<HTMLInputElement>) {
        const archivo = evento.currentTarget.files?.[0];
        if (!archivo) return;

        evento.currentTarget.value = "";
        const seleccion = ++seleccionActual.current;
        const sinPortada = modo === "editar"
            ? "El proyecto se guardará sin portada."
            : "El proyecto se creará sin portada.";

        function advertir(motivo: string) {
            if (seleccion !== seleccionActual.current) return;

            setAvisoLocal(portada
                ? "Archivo inválido, se mantiene la portada actual."
                : `${motivo} ${sinPortada}`);
        }

        const extension = archivo.name.split(".").pop()?.toLowerCase() ?? "";
        const formato = formatos.get(extension);
        const avisoTipo = "El archivo debe ser una imagen.";

        if (!formato || archivo.type !== formato) {
            advertir(avisoTipo);
            return;
        }

        if (archivo.size > MAX_PORTADA_MB * 1024 * 1024) {
            advertir(`La imagen supera los ${MAX_PORTADA_MB} MB. Usa una más ligera.`);
            return;
        }

        try {
            const imagen = await createImageBitmap(archivo);
            imagen.close();
        } catch {
            advertir(avisoTipo);
            return;
        }

        if (seleccion !== seleccionActual.current) return;

        setAvisoLocal("");
        onCambiar(archivo);
    }

    function quitarPortada() {
        seleccionActual.current += 1;
        setAvisoLocal("");
        onCambiar(null);
    }

    return (
        <div className="mb-margen-2xs grid gap-separacion-sm">
            <label htmlFor={id} className="inline-flex items-center gap-separacion-sm estilo-etiqueta-sm text-texto-fuerte">
                <LuImage aria-hidden="true" className="size-icono-sm shrink-0 text-principal" />
                Imagen de portada <span className="font-semi text-texto-secundario">(opcional)</span>
            </label>
            <div className="mt-margen-xs flex items-center gap-separacion-lg">
                <div className={`relative grid flex-none place-items-center overflow-hidden rounded-control border border-dashed border-borde-campo bg-fondo text-texto-tenue ${dimensiones}`}>
                    {typeof portada === "string" ? (
                        <Image src={portada} alt="Vista previa de la portada" fill className="object-cover" />
                    ) : portada ? (
                        <VistaPreviaArchivo archivo={portada} />
                    ) : (
                        <span role="img" aria-label="Sin imagen de portada">
                            <LuImage aria-hidden="true" className="size-icono-xl" />
                        </span>
                    )}
                </div>
                <div className="flex flex-col items-start gap-separacion-sm">
                    <input
                        id={id}
                        name="portada"
                        type="file"
                        accept=".jpg,.jpeg,.png,.webp"
                        onChange={seleccionarPortada}
                        aria-describedby={aviso ? `${ayudaId} ${avisoId}` : ayudaId}
                        className="peer sr-only"
                    />
                    <label htmlFor={id} className="boton boton-secundario boton-sm peer-focus-visible:[outline:var(--croma-foco-ancho)_solid_var(--croma-color-foco)] peer-focus-visible:[outline-offset:var(--croma-foco-separacion)]">
                        Subir imagen
                    </label>
                    <p id={ayudaId} className="estilo-cuerpo-sm text-texto-secundario">JPG, PNG o WebP · máx. {MAX_PORTADA_MB} MB</p>
                    {portada && <button type="button" onClick={quitarPortada} className="boton-texto">Quitar imagen</button>}
                </div>
            </div>
            <p id={avisoId} role="status" className={`flex items-start gap-separacion-sm overflow-hidden rounded-sm border-solid border-advertencia-borde bg-advertencia-fondo px-relleno-sm estilo-advertencia-sm text-advertencia-texto [transition:max-height_var(--croma-duracion-normal)_var(--croma-curva),opacity_var(--croma-duracion-normal)_var(--croma-curva),margin-top_var(--croma-duracion-normal)_var(--croma-curva),padding_var(--croma-duracion-normal)_var(--croma-curva),border-width_var(--croma-duracion-normal)_var(--croma-curva)] motion-reduce:transition-none ${aviso ? "mt-margen-2xs max-h-alto-advertencia-max border py-relleno-sm opacity-100" : "-mt-margen-sm max-h-0 border-0 py-0 opacity-0"}`}>
                {aviso && <>
                    <LuInfo aria-hidden="true" className="mt-(--croma-ajuste-optico) size-icono-sm shrink-0 text-advertencia-icono" />
                    <span>{aviso}</span>
                </>}
            </p>
            <span aria-hidden="true" className="min-h-alto-mensaje" />
        </div>
    );
}
