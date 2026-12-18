// Datos de la HU07. Cada prueba partirá del mismo modelo vacío.
export const proyectoDePrueba = {
    id: 701,
    nombre: 'Proyecto HU07',
    descripcion: 'Guardado manual de pantallas y párrafos',
    portada: null,
    num_pantallas: 0,
    creado_en: '2026-12-01T12:00:00Z',
    actualizado_en: '2026-12-15T21:01:00Z',
};

export const xmlInicial = `
<IFMLModel id="ifml_701" name="Croma">
  <InteractionFlowModel id="interaccion_701" name="Interaccion"/>
  <DomainModel id="dominio_701" name="Dominio"/>
</IFMLModel>`.trim();
