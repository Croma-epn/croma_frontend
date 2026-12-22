import { expect, test, type Page } from '@playwright/test';
import {
    abrirProyecto, agregar, boton, crearProyecto, guardar, pantallas, pausarGuardado, urlModelo,
} from './apoyo';

const dialogo = (page: Page) => page.getByRole('alertdialog', {
    name: 'No se pudieron guardar tus cambios', exact: true,
});

async function provocarError(page: Page, id: string) {
    const liberar = await pausarGuardado(page, id, true);
    const solicitud = page.waitForRequest(r => r.url() === urlModelo(id) && r.method() === 'PUT');
    await boton(page).click();
    const envio = await solicitud;
    try {
        await expect(boton(page)).toHaveAccessibleName('Guardando…');
    } finally {
        liberar();
    }
    await expect(dialogo(page)).toBeVisible();
    return envio.postData();
}

test('CA07 - Informa el error de guardado en la barra y en el diálogo', async ({ page }) => {
    // Dado que el estudiante tiene cambios pendientes.
    const id = await crearProyecto(page);
    await agregar(page, 'Pantalla');

    // Cuando falla el guardado en el servidor.
    await provocarError(page, id);

    // Entonces el botón muestra la exclamación y el mensaje de error.
    await expect(boton(page)).toHaveAccessibleName('No se pudo guardar');
    await expect(boton(page).getByTestId('icono-error')).toBeVisible();

    // Y el diálogo advierte de la pérdida de cambios y ofrece ambas acciones.
    const ventana = dialogo(page);
    await expect(ventana).toHaveAccessibleDescription(
        'No cierres el proyecto e intenta otra vez. Si sales ahora, perderás los cambios sin guardar.',
    );
    await expect(ventana.getByRole('button', { name: 'Reintentar' })).toBeVisible();
    await expect(ventana.getByRole('button', { name: 'Salir sin guardar' })).toBeVisible();
});

test('CA08 - Reintenta el guardado conservando los cambios', async ({ page }) => {
    // Dado que el estudiante está en el diálogo de error.
    const id = await crearProyecto(page);
    await agregar(page, 'Pantalla');
    await agregar(page, 'Párrafo');
    const xmlFallido = await provocarError(page, id);
    const liberar = await pausarGuardado(page, id);

    // Cuando pulsa "Reintentar".
    const respuesta = page.waitForResponse(r => r.url() === urlModelo(id) && r.request().method() === 'PUT');
    await dialogo(page).getByRole('button', { name: 'Reintentar' }).click();
    try {
        // Entonces se cierra el diálogo y se muestra "Guardando…" durante el reintento.
        await expect(dialogo(page)).toBeHidden();
        await expect(boton(page)).toHaveAccessibleName('Guardando…');
        await expect(boton(page)).toBeDisabled();
    } finally {
        liberar();
    }

    // Y el servidor confirma el mismo XML que falló la primera vez.
    const reintento = await respuesta;
    expect(reintento.status()).toBe(200);
    expect(reintento.request().postData()).toBe(xmlFallido);
    await expect(boton(page)).toHaveAccessibleName('Ya todo está guardado');
});

test('CA09 - Salir sin guardar conserva el último guardado exitoso', async ({ page }) => {
    // Dado que se guardó una pantalla y falló el guardado posterior de un párrafo.
    const id = await crearProyecto(page);
    await agregar(page, 'Pantalla');
    const { xml } = await guardar(page, id);
    await agregar(page, 'Párrafo');
    const fallido = await provocarError(page, id);
    expect(fallido).toContain('<Parrafo');

    // Cuando pulsa "Salir sin guardar".
    await dialogo(page).getByRole('button', { name: 'Salir sin guardar' }).click();

    // Entonces vuelve a "Mis proyectos" y al reabrir solo aparece la pantalla guardada.
    await expect(page).toHaveURL(/\/proyectos$/);
    await expect(page.getByRole('heading', { name: 'Mis proyectos', exact: true })).toBeVisible();
    const detalle = await abrirProyecto(page, id);
    expect(detalle.xml).toBe(xml);
    await expect(pantallas(page)).toHaveCount(1);
    await expect(pantallas(page).locator('li')).toHaveCount(0);
});
