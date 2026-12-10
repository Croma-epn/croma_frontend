import { expect, test } from '@playwright/test';
import { abrirEditorDesdeMenu, abrirEditorProyecto, proyectoDePrueba } from './apoyo';

const nombreNuevo = 'Nombre sin guardar';

test('CA10a - Cancela la edición con el botón Cancelar', async ({ page }) => {
    // Dado que el estudiante cambió el nombre en "Editar proyecto".
    const dialogo = await abrirEditorProyecto(page);
    const nombre = dialogo.getByRole('textbox', { name: 'Nombre del proyecto', exact: true });
    await nombre.fill(nombreNuevo);
    await expect(nombre).toHaveValue(nombreNuevo);

    // Cuando pulsa "Cancelar".
    await dialogo.getByRole('button', { name: 'Cancelar', exact: true }).click();

    // Entonces el modal se cierra y al reabrirlo se recupera el nombre original.
    await expect(dialogo).toBeHidden();
    await abrirEditorDesdeMenu(page);
    await expect(nombre).toHaveValue(proyectoDePrueba.nombre);
});

test('CA10b - Cancela la edición con la X', async ({ page }) => {
    // Dado que el estudiante cambió el nombre en "Editar proyecto".
    const dialogo = await abrirEditorProyecto(page);
    const nombre = dialogo.getByRole('textbox', { name: 'Nombre del proyecto', exact: true });
    await nombre.fill(nombreNuevo);
    await expect(nombre).toHaveValue(nombreNuevo);

    // Cuando pulsa la X.
    await dialogo.getByRole('button', { name: 'Cerrar', exact: true }).click();

    // Entonces el modal se cierra y al reabrirlo se recupera el nombre original.
    await expect(dialogo).toBeHidden();
    await abrirEditorDesdeMenu(page);
    await expect(nombre).toHaveValue(proyectoDePrueba.nombre);
});

test('CA10c - Cancela la edición con Esc', async ({ page }) => {
    // Dado que el estudiante cambió el nombre en "Editar proyecto".
    const dialogo = await abrirEditorProyecto(page);
    const nombre = dialogo.getByRole('textbox', { name: 'Nombre del proyecto', exact: true });
    await nombre.fill(nombreNuevo);
    await expect(nombre).toHaveValue(nombreNuevo);

    // Cuando pulsa Esc.
    await nombre.press('Escape');

    // Entonces el modal se cierra y al reabrirlo se recupera el nombre original.
    await expect(dialogo).toBeHidden();
    await abrirEditorDesdeMenu(page);
    await expect(nombre).toHaveValue(proyectoDePrueba.nombre);
});

test('CA10d - Cancela la edición al pulsar fuera del modal', async ({ page }) => {
    // Dado que el estudiante cambió el nombre en "Editar proyecto".
    const dialogo = await abrirEditorProyecto(page);
    const nombre = dialogo.getByRole('textbox', { name: 'Nombre del proyecto', exact: true });
    await nombre.fill(nombreNuevo);
    await expect(nombre).toHaveValue(nombreNuevo);

    // Cuando pulsa en una esquina de la pantalla, fuera del modal.
    await page.mouse.click(1, 1);

    // Entonces el modal se cierra y al reabrirlo se recupera el nombre original.
    await expect(dialogo).toBeHidden();
    await abrirEditorDesdeMenu(page);
    await expect(nombre).toHaveValue(proyectoDePrueba.nombre);
});
