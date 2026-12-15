export const modeloEjemploXML = `
<IFMLModel id="m1" name="Sistema de biblioteca">
  <InteractionFlowModel id="ifm1" name="Interacción">
    <Pantalla id="VC-01" name="Inicio de sesión" nombreTecnico="inicioSesion" coorX="250" coorY="180"/>
    <Pantalla id="VC-02" name="Registro de usuario" nombreTecnico="registroUsuario" coorX="750" coorY="180"/>
    <Pantalla id="VC-03" name="Recuperar contraseña" nombreTecnico="recuperarContrasena" coorX="750" coorY="500"/>
    <Pantalla id="VC-04" name="Nueva pantalla 4" nombreTecnico="Pantalla4" coorX="1290" coorY="128"/>
    <Pantalla id="VC-05" name="Nueva pantalla 5" nombreTecnico="Pantalla5" coorX="270" coorY="296"/>
    <Pantalla id="VC-06" name="Nueva pantalla 6" nombreTecnico="Pantalla6" coorX="610" coorY="296">
      <Parrafo id="P-01" name="Nuevo párrafo 1" nombreTecnico="Parrafo1"/>
      <Parrafo id="P-02" name="Bienvenida" nombreTecnico="mensajeBienvenida">Bienvenido al sistema de bibliotecas.</Parrafo>
    </Pantalla>
  </InteractionFlowModel>
  <DomainModel id="dm1" name="Dominio"/>
</IFMLModel>
`;