import { expect, test } from '@playwright/test';
import { abrirMisProyectos, proyectoDePrueba } from './apoyo';

for (const vista of ['tablero', 'lista']) {
    test(`CA01 - Muestra únicamente Editar proyecto en la vista de ${vista}`, async ({ page }) => {
        // Dado que el estudiante está en "Mis proyectos".
        await abrirMisProyectos(page);
        const selectorVista = page.getByRole('button', { name: `Vista de ${vista}`, exact: true });
        await selectorVista.click();
        await expect(selectorVista).toHaveAttribute('aria-pressed', 'true');

        // Cuando pulsa los tres puntos del proyecto.
        const opciones = page.getByRole('button', {
            name: `Opciones de ${proyectoDePrueba.nombre}`,
            exact: true,
        });
        await opciones.click();

        // Entonces el menú muestra una única opción.
        const menu = page.getByRole('menu');
        await expect(menu).toBeVisible();
        const items = menu.getByRole('menuitem')
            .or(menu.getByRole('menuitemcheckbox'))
            .or(menu.getByRole('menuitemradio'));
        await expect(items).toHaveCount(1);
        await expect(menu.getByRole('menuitem', { name: 'Editar proyecto', exact: true })).toBeVisible();
    });
}

test('CA02 - Abre Editar proyecto con el nombre, la descripción y la portada actuales', async ({ page }) => {
    const proyectoConPortada = {
        ...proyectoDePrueba,
        portada: '/tests/SampleJPGImage_4mb.webp',
    };

    // Dado que el estudiante tiene abierto el menú del proyecto.
    await abrirMisProyectos(page, proyectoConPortada);
    await page.getByRole('button', {
        name: `Opciones de ${proyectoConPortada.nombre}`,
        exact: true,
    }).click();

    // Cuando pulsa "Editar proyecto".
    await page.getByRole('menuitem', { name: 'Editar proyecto', exact: true }).click();

    // Entonces el modal muestra los datos actuales del proyecto.
    const dialogo = page.getByRole('dialog', { name: 'Editar proyecto', exact: true });
    await expect(dialogo).toBeVisible();
    await expect(dialogo.getByRole('textbox', { name: 'Nombre del proyecto', exact: true }))
        .toHaveValue(proyectoConPortada.nombre);
    await expect(dialogo.getByRole('textbox', { name: 'Descripción', exact: true }))
        .toHaveValue(proyectoConPortada.descripcion);

    const portada = dialogo.getByRole('img', { name: 'Vista previa de la portada', exact: true });
    await expect(portada).toBeVisible();
    await expect(portada).toHaveAttribute('src', /SampleJPGImage_4mb\.webp/);
    await expect.poll(() => portada.evaluate((imagen: HTMLImageElement) => imagen.naturalWidth))
        .toBeGreaterThan(0);
});
