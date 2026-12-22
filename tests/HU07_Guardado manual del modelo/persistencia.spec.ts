import { expect, test } from '@playwright/test';
import {
    abrirProyecto, agregar, crearProyecto, fechaEsperada, guardar, pantallas, tarjeta, volverAlListado,
} from './apoyo';

test('CA05 - Recupera las pantallas y sus párrafos al reabrir el proyecto', async ({ page }) => {
    // Dado que el estudiante guardó dos pantallas y un párrafo en la primera.
    const id = await crearProyecto(page);
    await agregar(page, 'Pantalla');
    await agregar(page, 'Párrafo');
    await agregar(page, 'Pantalla');
    const { xml } = await guardar(page, id);

    // Cuando vuelve a "Mis proyectos" y abre el mismo proyecto.
    await volverAlListado(page);
    const detalle = await abrirProyecto(page, id);

    // Entonces el servidor devuelve el XML guardado y el lienzo conserva la ubicación del párrafo.
    expect(detalle.xml).toBe(xml);
    await expect(pantallas(page)).toHaveCount(2);
    const primera = pantallas(page).filter({ hasText: 'VC-01' });
    const segunda = pantallas(page).filter({ hasText: 'VC-02' });
    await expect(primera.locator('li')).toHaveCount(1);
    await expect(primera.locator('li')).toContainText('Párrafo');
    await expect(segunda).toBeVisible();
    await expect(segunda.locator('li')).toHaveCount(0);
});

test('CA10 - Último guardado en "Mis proyectos"', async ({ page }) => {
    // Dado que el estudiante acaba de guardar el proyecto.
    const id = await crearProyecto(page);
    await agregar(page, 'Pantalla');
    const { fecha } = await guardar(page, id);

    // Cuando pulsa el logo "Croma".
    await volverAlListado(page);

    // Entonces la tarjeta de ese proyecto muestra la fecha y hora del guardado.
    const proyecto = tarjeta(page, id);
    await expect(proyecto.getByText(`Último guardado: ${fechaEsperada(fecha)}`, { exact: true })).toBeVisible();
    await expect(proyecto.locator('time')).toHaveAttribute('datetime', fecha);
});
