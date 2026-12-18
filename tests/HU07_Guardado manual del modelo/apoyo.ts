import { expect, type Locator, type Page } from '@playwright/test';

const origen = 'http://localhost:3000';
const api = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '');

export const barra = (page: Page) => page.getByRole('banner');
export const boton = (page: Page) => barra(page).getByTitle('Guardar (Ctrl+S / Cmd+S)');
export const lienzo = (page: Page) => page.getByRole('region', { name: 'Lienzo de modelado' });
export const pantallas = (page: Page) => lienzo(page).locator('[data-pantalla-id]');
export const tarjeta = (page: Page, id: string) => page.getByRole('article')
    .filter({ has: page.locator(`a[href="/proyecto/${id}"]`) });

export async function crearProyecto(page: Page) {
    const correo = process.env.CROMA_TEST_CORREO;
    const clave = process.env.CROMA_TEST_CONTRASENA;
    if (!correo || !clave || !api) throw new Error('Configura la cuenta de prueba y NEXT_PUBLIC_API_URL.');

    await page.goto(`${origen}/autenticacion/inicio-sesion`);
    await page.getByLabel('Correo electrónico', { exact: true }).fill(correo);
    await page.getByLabel('Contraseña', { exact: true }).fill(clave);
    await page.getByRole('button', { name: 'Iniciar sesión', exact: true }).click();
    await page.getByRole('link', { name: 'Crear proyecto', exact: true }).click();
    await page.getByRole('textbox', { name: 'Nombre del proyecto', exact: true })
        .fill(`HU07 ${Date.now()}-${Math.floor(Math.random() * 10000)}`);
    await page.getByRole('button', { name: 'Crear proyecto', exact: true }).click();
    await expect(lienzo(page)).toBeVisible();
    await expect(boton(page)).toHaveAccessibleName('Guardar');
    const id = new URL(page.url()).pathname.split('/').at(-1)!;
    expect(id).toMatch(/^\d+$/);
    return id;
}

export async function volverAlListado(page: Page) {
    await barra(page).getByRole('link', { name: 'Croma, mis proyectos' }).click();
    await expect(page.getByRole('heading', { name: 'Mis proyectos', exact: true })).toBeVisible();
}

export async function abrirProyecto(page: Page, id: string) {
    const respuesta = page.waitForResponse(r =>
        r.url() === `${api}/proyectos/${id}/` && r.request().method() === 'GET');
    await tarjeta(page, id).locator(`a[href="/proyecto/${id}"]`).click();
    const detalle = await respuesta;
    expect(detalle.status()).toBe(200);
    await expect(lienzo(page)).toBeVisible();
    return await detalle.json() as { actualizado_en: string; xml: string };
}

export function fechaEsperada(fecha: string) {
    return new Intl.DateTimeFormat('es-EC', {
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'America/Guayaquil',
    }).format(new Date(fecha));
}

export async function obtenerPosicion(elemento: Locator) {
    await expect(elemento).toBeVisible();
    const posicion = await elemento.boundingBox();
    if (!posicion) throw new Error('No se pudo obtener la posición del elemento.');
    return posicion;
}

export async function agregar(page: Page, nombre: 'Pantalla' | 'Párrafo') {
    await page.getByRole('button', { name: nombre, exact: true }).click();
}

export const urlModelo = (id: string) => `${api}/proyectos/${id}/modelo/`;

export async function guardar(page: Page, id: string) {
    const respuesta = page.waitForResponse(r =>
        r.url() === urlModelo(id) && r.request().method() === 'PUT');
    await boton(page).click();
    const guardado = await respuesta;
    expect(guardado.status()).toBe(200);
    expect(guardado.request().headers()['content-type']).toContain('application/xml');
    const { actualizado_en } = await guardado.json();
    expect(Number.isFinite(Date.parse(actualizado_en))).toBe(true);
    await expect(boton(page)).toHaveAccessibleName('Ya todo está guardado');
    return { fecha: actualizado_en as string, xml: guardado.request().postData()! };
}

// La petición queda pendiente hasta que la prueba inspecciona la barra.
export async function pausarGuardado(page: Page, id: string, fallar = false) {
    let liberar!: () => void;
    const espera = new Promise<void>(resolve => { liberar = resolve; });
    await page.route(urlModelo(id), async ruta => {
        await espera;
        if (fallar) {
            await ruta.fulfill({ status: 500, json: { mensaje: 'Error de prueba', errores: {} } });
        } else {
            await ruta.continue();
        }
    }, { times: 1 });
    return liberar;
}
