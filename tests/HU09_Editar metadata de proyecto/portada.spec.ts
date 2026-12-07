import { expect, test, type Locator, type Page } from '@playwright/test';
import { abrirEditorProyecto, proyectoDePrueba } from './apoyo';

const proyectoConPortada = {
    ...proyectoDePrueba,
    portada: '/tests/PortadaProyecto.png',
};

async function elegirPortada(page: Page, dialogo: Locator, nombreArchivo: string) {
    const [selector] = await Promise.all([
        page.waitForEvent('filechooser'),
        dialogo.getByText('Subir imagen', { exact: true }).click(),
    ]);
    await selector.setFiles(`public/tests/${nombreArchivo}`);
}

test('CA06 - Muestra la vista previa de la nueva portada', async ({ page }) => {
    // Dado que el estudiante está en "Editar proyecto" con una portada guardada.
    const dialogo = await abrirEditorProyecto(page, proyectoConPortada);
    const portadaActual = dialogo.getByRole('img', { name: 'Vista previa de la portada', exact: true });
    await expect(portadaActual).toBeVisible();

    // Cuando pulsa "Subir imagen" y elige una imagen de hasta 4 MB.
    const nombreArchivo = 'SampleJPGImage_4mb.webp';
    await elegirPortada(page, dialogo, nombreArchivo);

    // Entonces la nueva imagen reemplaza a la anterior en la vista previa.
    const nuevaPortada = dialogo.getByRole('img', {
        name: `Vista previa de la portada: ${nombreArchivo}`,
        exact: true,
    });
    await expect(nuevaPortada).toBeVisible();
    await expect.poll(() => nuevaPortada.evaluate((imagen: HTMLImageElement) => imagen.naturalWidth))
        .toBeGreaterThan(0);
    await expect(portadaActual).toHaveCount(0);
});

test('CA07 - Quita la portada y deja vacía la vista previa', async ({ page }) => {
    // Dado que el estudiante está en "Editar proyecto" con una portada guardada.
    const dialogo = await abrirEditorProyecto(page, proyectoConPortada);
    const portadaActual = dialogo.getByRole('img', { name: 'Vista previa de la portada', exact: true });
    await expect(portadaActual).toBeVisible();

    // Cuando pulsa "Quitar imagen".
    const quitarImagen = dialogo.getByRole('button', { name: 'Quitar imagen', exact: true });
    await quitarImagen.click();

    // Entonces se muestra el estado vacío y desaparecen la portada y el botón de quitar.
    await expect(dialogo.getByRole('img', { name: 'Sin imagen de portada', exact: true })).toBeVisible();
    await expect(portadaActual).toHaveCount(0);
    await expect(quitarImagen).toHaveCount(0);
});

test('CA08a - Rechaza una imagen de más de 4 MB en un proyecto sin portada', async ({ page }) => {
    // Dado que el estudiante está en "Editar proyecto" de un proyecto sin portada.
    const dialogo = await abrirEditorProyecto(page);
    const portadaVacia = dialogo.getByRole('img', { name: 'Sin imagen de portada', exact: true });
    await expect(portadaVacia).toBeVisible();

    // Cuando elige una imagen de más de 4 MB.
    await elegirPortada(page, dialogo, 'SampleJPGImage_5mb.jpg');

    // Entonces aparece el aviso de tamaño y la vista previa sigue vacía.
    await expect(dialogo.getByText(
        'La imagen supera los 4 MB. Usa una más ligera. El proyecto se guardará sin portada.',
        { exact: true },
    )).toBeVisible();
    await expect(portadaVacia).toBeVisible();
    await expect(dialogo.getByRole('button', { name: 'Quitar imagen', exact: true })).toHaveCount(0);
});

test('CA08b - Rechaza un archivo que no es imagen en un proyecto sin portada', async ({ page }) => {
    // Dado que el estudiante está en "Editar proyecto" de un proyecto sin portada.
    const dialogo = await abrirEditorProyecto(page);
    const portadaVacia = dialogo.getByRole('img', { name: 'Sin imagen de portada', exact: true });
    await expect(portadaVacia).toBeVisible();

    // Cuando elige un archivo que no es una imagen.
    await elegirPortada(page, dialogo, 'test.txt');

    // Entonces aparece el aviso de tipo de archivo y la vista previa sigue vacía.
    await expect(dialogo.getByText(
        'El archivo debe ser una imagen. El proyecto se guardará sin portada.',
        { exact: true },
    )).toBeVisible();
    await expect(portadaVacia).toBeVisible();
    await expect(dialogo.getByRole('button', { name: 'Quitar imagen', exact: true })).toHaveCount(0);
});

test('CA09a - Conserva la portada al elegir una imagen de más de 4 MB', async ({ page }) => {
    // Dado que el estudiante está en "Editar proyecto" de un proyecto con portada.
    const dialogo = await abrirEditorProyecto(page, proyectoConPortada);
    const portadaActual = dialogo.getByRole('img', { name: 'Vista previa de la portada', exact: true });
    await expect(portadaActual).toBeVisible();
    await expect(portadaActual).toHaveAttribute('src', /PortadaProyecto\.png/);
    const origenPortada = await portadaActual.evaluate((imagen: HTMLImageElement) => imagen.src);

    // Cuando elige una imagen de más de 4 MB.
    await elegirPortada(page, dialogo, 'SampleJPGImage_5mb.jpg');

    // Entonces aparece el aviso amarillo y se conserva la portada original.
    const aviso = dialogo.getByRole('status').filter({
        hasText: 'Archivo inválido, se mantiene la portada actual.',
    });
    await expect(aviso).toBeVisible();
    await expect(aviso).toHaveText('Archivo inválido, se mantiene la portada actual.');
    await expect(aviso).toHaveCSS('background-color', 'rgb(255, 248, 225)');
    await expect(portadaActual).toBeVisible();
    await expect.poll(() => portadaActual.evaluate((imagen: HTMLImageElement) => imagen.src))
        .toBe(origenPortada);
    await expect.poll(() => portadaActual.evaluate((imagen: HTMLImageElement) => imagen.naturalWidth))
        .toBeGreaterThan(0);
});

test('CA09b - Conserva la portada al elegir un archivo que no es imagen', async ({ page }) => {
    // Dado que el estudiante está en "Editar proyecto" de un proyecto con portada.
    const dialogo = await abrirEditorProyecto(page, proyectoConPortada);
    const portadaActual = dialogo.getByRole('img', { name: 'Vista previa de la portada', exact: true });
    await expect(portadaActual).toBeVisible();
    await expect(portadaActual).toHaveAttribute('src', /PortadaProyecto\.png/);
    const origenPortada = await portadaActual.evaluate((imagen: HTMLImageElement) => imagen.src);

    // Cuando elige un archivo que no es una imagen.
    await elegirPortada(page, dialogo, 'test.txt');

    // Entonces aparece el aviso amarillo y se conserva la portada original.
    const aviso = dialogo.getByRole('status').filter({
        hasText: 'Archivo inválido, se mantiene la portada actual.',
    });
    await expect(aviso).toBeVisible();
    await expect(aviso).toHaveText('Archivo inválido, se mantiene la portada actual.');
    await expect(aviso).toHaveCSS('background-color', 'rgb(255, 248, 225)');
    await expect(portadaActual).toBeVisible();
    await expect.poll(() => portadaActual.evaluate((imagen: HTMLImageElement) => imagen.src))
        .toBe(origenPortada);
    await expect.poll(() => portadaActual.evaluate((imagen: HTMLImageElement) => imagen.naturalWidth))
        .toBeGreaterThan(0);
});
