import { expect, test } from '@playwright/test';
import { abrirEditorProyecto, proyectoDePrueba } from './apoyo';

const nombreObligatorio = 'El nombre del proyecto es obligatorio.';

test('CA04a - Muestra el error al borrar el nombre sin salir del campo', async ({ page }) => {
    // Dado que el estudiante tiene abierto el editor de un proyecto con nombre.
    const dialogo = await abrirEditorProyecto(page);
    const nombre = dialogo.getByRole('textbox', { name: 'Nombre del proyecto', exact: true });
    await expect(nombre).toHaveValue(proyectoDePrueba.nombre);

    // Cuando borra el nombre.
    await nombre.clear();

    // Entonces el error aparece mientras el campo sigue enfocado.
    await expect(nombre).toBeFocused();
    await expect(dialogo.getByText(nombreObligatorio, { exact: true })).toBeVisible();
});

test('CA04b - Muestra el error al salir del campo con el nombre vacío', async ({ page }) => {
    // Dado que el estudiante tiene abierto el editor de un proyecto.
    const dialogo = await abrirEditorProyecto(page);
    const nombre = dialogo.getByRole('textbox', { name: 'Nombre del proyecto', exact: true });

    // Cuando borra el nombre y sale del campo con Tab.
    await nombre.clear();
    await nombre.press('Tab');

    // Entonces el error sigue visible después de salir del campo.
    await expect(nombre).not.toBeFocused();
    await expect(dialogo.getByText(nombreObligatorio, { exact: true })).toBeVisible();
});

test('CA04c - Impide guardar los cambios cuando el nombre está vacío', async ({ page }) => {
    // Dado que el estudiante cambió la descripción y dejó el nombre vacío.
    const dialogo = await abrirEditorProyecto(page);
    const nombre = dialogo.getByRole('textbox', { name: 'Nombre del proyecto', exact: true });
    await dialogo.getByRole('textbox', { name: 'Descripción', exact: true })
        .fill('Descripción sin guardar');
    await nombre.clear();

    let envios = 0;
    const rutaProyecto = `**/proyectos/${proyectoDePrueba.id}/`;
    await page.route(rutaProyecto, async (ruta) => {
        if (ruta.request().method() === 'PATCH') {
            envios += 1;
            await ruta.abort();
        } else {
            await ruta.fallback();
        }
    });

    // Cuando pulsa "Guardar cambios".
    const guardar = dialogo.getByRole('button', { name: 'Guardar cambios', exact: true });
    await expect(guardar).toBeEnabled();
    await guardar.click();

    // Entonces el modal sigue abierto, el foco vuelve al nombre y no se envía la actualización.
    await expect(dialogo).toBeVisible();
    await expect(nombre).toBeFocused();
    await expect(dialogo.getByText(nombreObligatorio, { exact: true })).toBeVisible();
    await expect(guardar).toBeEnabled();
    expect(envios).toBe(0);
    await expect(page.getByText('Proyecto actualizado.', { exact: true })).toHaveCount(0);
});
