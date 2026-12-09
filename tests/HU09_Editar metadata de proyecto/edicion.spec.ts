import { expect, test, type Page, type Request } from '@playwright/test';
import type { ProyectoApi } from '../../src/interfaces/proyecto/proyecto';
import { abrirEditorProyecto, elegirPortada, proyectoDePrueba } from './apoyo';

async function simularActualizacion(page: Page, proyecto: ProyectoApi) {
    const api = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '');
    const url = `${api}/proyectos/${proyecto.id}/`;
    const headers = {
        'access-control-allow-origin': 'http://localhost:3000',
        'access-control-allow-credentials': 'true',
        'access-control-allow-methods': 'PATCH',
        'access-control-allow-headers': 'authorization, content-type',
    };

    await page.route(url, async (ruta) => {
        const metodo = ruta.request().method();
        if (metodo === 'OPTIONS') {
            await ruta.fulfill({ status: 204, headers });
        } else if (metodo === 'PATCH') {
            await ruta.fulfill({ json: proyecto, headers });
        } else {
            await ruta.fallback();
        }
    });

    return url;
}

async function leerCambios(solicitud: Request) {
    const cuerpo = solicitud.postDataBuffer();
    if (!cuerpo) throw new Error('El PATCH debe incluir los cambios.');

    return new Response(new Uint8Array(cuerpo), {
        headers: { 'content-type': solicitud.headers()['content-type'] },
    }).formData();
}

test('CA03a - Guarda el cambio de nombre y actualiza el listado', async ({ page }) => {
    // Dado que el estudiante está en "Editar proyecto".
    const actualizado = { ...proyectoDePrueba, nombre: 'Proyecto HU09 actualizado' };
    const url = await simularActualizacion(page, actualizado);
    const dialogo = await abrirEditorProyecto(page);

    // Cuando edita el nombre y pulsa "Guardar cambios".
    await dialogo.getByRole('textbox', { name: 'Nombre del proyecto', exact: true }).fill(actualizado.nombre);
    const [solicitud] = await Promise.all([
        page.waitForRequest((peticion) => peticion.url() === url && peticion.method() === 'PATCH'),
        dialogo.getByRole('button', { name: 'Guardar cambios', exact: true }).click(),
    ]);

    // Entonces se envía solo el cambio, se cierra el modal y se actualiza el proyecto.
    const cambios = await leerCambios(solicitud);
    expect([...cambios.keys()]).toEqual(['nombre']);
    expect(cambios.get('nombre')).toBe(actualizado.nombre);
    await expect(dialogo).toBeHidden();
    await expect(page.getByText('Proyecto actualizado.', { exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: actualizado.nombre, exact: true })).toBeVisible();
});

test('CA03b - Guarda el cambio de descripción y actualiza el listado', async ({ page }) => {
    // Dado que el estudiante está en "Editar proyecto".
    const actualizado = { ...proyectoDePrueba, descripcion: 'Descripción actualizada de HU09' };
    const url = await simularActualizacion(page, actualizado);
    const dialogo = await abrirEditorProyecto(page);

    // Cuando edita la descripción y pulsa "Guardar cambios".
    await dialogo.getByRole('textbox', { name: 'Descripción', exact: true }).fill(actualizado.descripcion);
    const [solicitud] = await Promise.all([
        page.waitForRequest((peticion) => peticion.url() === url && peticion.method() === 'PATCH'),
        dialogo.getByRole('button', { name: 'Guardar cambios', exact: true }).click(),
    ]);

    // Entonces se envía solo el cambio, se cierra el modal y se actualiza el proyecto.
    const cambios = await leerCambios(solicitud);
    expect([...cambios.keys()]).toEqual(['descripcion']);
    expect(cambios.get('descripcion')).toBe(actualizado.descripcion);
    await expect(dialogo).toBeHidden();
    await expect(page.getByText('Proyecto actualizado.', { exact: true })).toBeVisible();
    await expect(page.getByText(actualizado.descripcion, { exact: true })).toBeVisible();
});

test('CA03c - Guarda el cambio de portada y actualiza el listado', async ({ page }) => {
    // Dado que el estudiante está en "Editar proyecto".
    const actualizado = { ...proyectoDePrueba, portada: '/tests/PortadaProyecto.png' };
    const url = await simularActualizacion(page, actualizado);
    const dialogo = await abrirEditorProyecto(page);

    // Cuando elige una portada nueva y pulsa "Guardar cambios".
    await elegirPortada(page, dialogo, 'PortadaProyecto.png');
    await expect(dialogo.getByRole('img', {
        name: 'Vista previa de la portada: PortadaProyecto.png',
        exact: true,
    })).toBeVisible();
    const [solicitud] = await Promise.all([
        page.waitForRequest((peticion) => peticion.url() === url && peticion.method() === 'PATCH'),
        dialogo.getByRole('button', { name: 'Guardar cambios', exact: true }).click(),
    ]);

    // Entonces se envía solo el cambio, se cierra el modal y se actualiza el proyecto.
    const cambios = await leerCambios(solicitud);
    expect([...cambios.keys()]).toEqual(['portada']);
    expect(cambios.get('portada')).toMatchObject({ name: 'PortadaProyecto.png', type: 'image/png' });
    await expect(dialogo).toBeHidden();
    await expect(page.getByText('Proyecto actualizado.', { exact: true })).toBeVisible();
    const portada = page.getByRole('img', { name: `Portada de ${actualizado.nombre}`, exact: true });
    await expect(portada).toBeVisible();
    await expect(portada).toHaveAttribute('src', /PortadaProyecto\.png/);
    await expect.poll(() => portada.evaluate((imagen: HTMLImageElement) => imagen.naturalWidth))
        .toBeGreaterThan(0);
});

test('CA05a - Limita el nombre a 30 caracteres y permite guardarlo', async ({ page }) => {
    // Dado que el estudiante está en "Editar proyecto".
    const texto = 'a'.repeat(30);
    const actualizado = { ...proyectoDePrueba, nombre: texto };
    const url = await simularActualizacion(page, actualizado);
    const dialogo = await abrirEditorProyecto(page);
    const nombre = dialogo.getByRole('textbox', { name: 'Nombre del proyecto', exact: true });

    // Cuando escribe 30 caracteres e intenta agregar uno más.
    await nombre.fill(texto);
    await nombre.press('End');
    await nombre.press('b');

    // Entonces el campo conserva los 30 caracteres y muestra la advertencia.
    await expect(nombre).toHaveValue(texto);
    await expect(dialogo.getByText(
        'Alcanzaste el máximo de 30 caracteres.',
        { exact: true },
    )).toBeVisible();

    // Y al pulsar "Guardar cambios", se guarda el nombre con los 30 caracteres.
    const guardar = dialogo.getByRole('button', { name: 'Guardar cambios', exact: true });
    await expect(guardar).toBeEnabled();

    const [solicitud] = await Promise.all([
        page.waitForRequest((peticion) => peticion.url() === url && peticion.method() === 'PATCH'),
        guardar.click(),
    ]);

    const cambios = await leerCambios(solicitud);
    expect(cambios.get('nombre')).toBe(texto);
    await expect(dialogo).toBeHidden();
    await expect(page.getByRole('heading', { name: texto, exact: true })).toBeVisible();
    await expect(page.getByText('Proyecto actualizado.', { exact: true })).toBeVisible();
});

test('CA05b - Limita la descripción a 150 caracteres y permite guardarla', async ({ page }) => {
    // Dado que el estudiante está en "Editar proyecto".
    const texto = 'a'.repeat(150);
    const actualizado = { ...proyectoDePrueba, descripcion: texto };
    const url = await simularActualizacion(page, actualizado);
    const dialogo = await abrirEditorProyecto(page);
    const descripcion = dialogo.getByRole('textbox', { name: 'Descripción', exact: true });

    // Cuando escribe 150 caracteres e intenta agregar uno más.
    await descripcion.fill(texto);
    await descripcion.press('End');
    await descripcion.press('b');

    // Entonces el campo conserva los 150 caracteres y muestra la advertencia.
    await expect(descripcion).toHaveValue(texto);
    await expect(dialogo.getByText(
        'Alcanzaste el máximo de 150 caracteres.',
        { exact: true },
    )).toBeVisible();

    // Y al pulsar "Guardar cambios", se guarda la descripción con los 150 caracteres.
    const guardar = dialogo.getByRole('button', { name: 'Guardar cambios', exact: true });
    await expect(guardar).toBeEnabled();

    const [solicitud] = await Promise.all([
        page.waitForRequest((peticion) => peticion.url() === url && peticion.method() === 'PATCH'),
        guardar.click(),
    ]);

    const cambios = await leerCambios(solicitud);
    expect(cambios.get('descripcion')).toBe(texto);
    await expect(dialogo).toBeHidden();
    await expect(page.getByText(texto, { exact: true })).toBeVisible();
    await expect(page.getByText('Proyecto actualizado.', { exact: true })).toBeVisible();
});
