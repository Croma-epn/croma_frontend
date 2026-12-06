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
