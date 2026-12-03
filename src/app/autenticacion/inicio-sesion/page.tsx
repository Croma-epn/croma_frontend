import { InicioSesionFormulario } from "@/components/inicio-sesion/inicio-sesion-formulario/InicioSesionFormulario";
import { PanelInicio } from "@/components/panel-inicio/PanelInicio";
import Link from "next/link";

export default function InicioSesionPagina() {
    return (
        <div className="grid h-screen [grid-template-columns:minmax(var(--croma-ancho-acceso-lateral),var(--croma-acceso-fraccion-lateral))_minmax(var(--croma-ancho-acceso-principal),var(--croma-acceso-fraccion-principal))] bg-superficie text-texto max-celular:[grid-template-columns:1fr]">
            <PanelInicio />
            <main className="flex items-start justify-center overflow-auto [padding:clamp(var(--croma-relleno-3xl),var(--croma-relleno-acceso-superior-fluido),var(--croma-relleno-10xl))_var(--croma-relleno-3xl)_var(--croma-relleno-4xl)] max-celular:min-h-screen max-celular:px-relleno-2xl max-celular:pb-relleno-3xl">
                <div className="[width:min(100%,var(--croma-ancho-formulario))] [animation:fadeUp_var(--croma-duracion-normal)_var(--croma-curva)_both]">
                    <h1 className="my-margen-sm flex items-center gap-separacion-sm estilo-titulo-2xl tracking-titulo">Continúa tu trabajo</h1>
                    <InicioSesionFormulario />
                    <p className="mt-margen-2xl text-center estilo-cuerpo-sm text-texto-secundario">
                        ¿Todavía no tienes cuenta?{' '}
                        <Link href="/autenticacion/registro" className="boton-texto">Crear una cuenta</Link>
                    </p>
                </div>
            </main>
        </div>
    )
}
