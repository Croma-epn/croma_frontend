import { ControlSesion } from "@/components/autenticacion/control-sesion/ControlSesion";
import { Encabezado } from "@/components/ui/Encabezado";
import { ProveedorProyectoAbierto } from "@/components/proyecto/proyecto-abierto/ProveedorProyectoAbierto";

export default function PrincipalLayout({ children }: { children: React.ReactNode }) {
    return <ControlSesion>
        <ProveedorProyectoAbierto>
            <Encabezado />
            {children}
        </ProveedorProyectoAbierto>
    </ControlSesion>;
}
