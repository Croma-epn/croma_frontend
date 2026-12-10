import { ControlSesion } from "@/components/autenticacion/control-sesion/ControlSesion";

export default function AutenticacionLayout({ children }: { children: React.ReactNode }) {
    return <ControlSesion soloInvitados>{children}</ControlSesion>;
}
