import { expect, test, type Page, type Request } from '@playwright/test';
import type { ProyectoApi } from '../../src/interfaces/proyecto/proyecto';
import { abrirEditorProyecto, proyectoDePrueba } from './apoyo';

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
    // Dado que el estudiante está en «Editar proyecto».
    const actualizado = { ...proyectoDePrueba, nombre: 'Proyecto HU09 actualizado' };
    const url = await simularActualizacion(page, actualizado);
    const dialogo = await abrirEditorProyecto(page);

    // Cuando edita el nombre y pulsa «Guardar cambios».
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
    // Dado que el estudiante está en «Editar proyecto».
    const actualizado = { ...proyectoDePrueba, descripcion: 'Descripción actualizada de HU09' };
    const url = await simularActualizacion(page, actualizado);
    const dialogo = await abrirEditorProyecto(page);

    // Cuando edita la descripción y pulsa «Guardar cambios».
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
    // Dado que el estudiante está en «Editar proyecto».
    const actualizado = { ...proyectoDePrueba, portada: '/tests/PortadaProyecto.png' };
    const url = await simularActualizacion(page, actualizado);
    const dialogo = await abrirEditorProyecto(page);

    // Cuando elige una portada nueva y pulsa «Guardar cambios».
    const [selector] = await Promise.all([
        page.waitForEvent('filechooser'),
        dialogo.getByText('Subir imagen', { exact: true }).click(),
    ]);
    await selector.setFiles('public/tests/PortadaProyecto.png');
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
