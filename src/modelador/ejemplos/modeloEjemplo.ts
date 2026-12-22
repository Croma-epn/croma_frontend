export const modeloEjemploXML = `
<IFMLModel id="m1" name="Sistema de biblioteca">
  <InteractionFlowModel id="ifm1" name="Interacción">

    <Pantalla
      id="id-550e8400-e29b-41d4-a716-446655440001"
      name="inicioSesion"
      codigo="VC-01"
      nombreNegocio="Inicio de sesión"
      coorX="250"
      coorY="180">

      <Parrafo id="id-550e8400-e29b-41d4-a716-446655440002" name="p1">Bienvenido al sistema de biblioteca.</Parrafo>
      <Parrafo id="id-550e8400-e29b-41d4-a716-446655440003" name="p2">Ingresa tus credenciales para continuar.</Parrafo>

    </Pantalla>

    <Pantalla
      id="id-550e8400-e29b-41d4-a716-446655440004"
      name="registroUsuario"
      codigo="VC-02"
      nombreNegocio="Registro de usuario"
      coorX="750"
      coorY="180">

      <Parrafo id="id-550e8400-e29b-41d4-a716-446655440005" name="p3">Completa tus datos personales.</Parrafo>
      <Parrafo id="id-550e8400-e29b-41d4-a716-446655440006" name="p4">Tus datos serán tratados de forma confidencial.</Parrafo>

    </Pantalla>

    <Pantalla
      id="id-550e8400-e29b-41d4-a716-446655440007"
      name="recuperarContrasena"
      codigo="VC-03"
      nombreNegocio="Recuperar contraseña"
      coorX="250"
      coorY="500">

      <Parrafo id="id-550e8400-e29b-41d4-a716-446655440008" name="p5">Ingresa tu correo electrónico para recuperar tu contraseña.</Parrafo>

    </Pantalla>

    <Pantalla
      id="id-550e8400-e29b-41d4-a716-446655440009"
      name="paginaPrincipal"
      codigo="VC-04"
      nombreNegocio="Página principal"
      coorX="750"
      coorY="500"/>

  </InteractionFlowModel>
  <DomainModel id="dm1" name="Dominio"/>
</IFMLModel>
`;