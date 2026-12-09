import { expect, type Locator, type Page } from '@playwright/test';
import type { ProyectoApi, RespuestaListarProyectos } from '../../src/interfaces/proyecto/proyecto';

const origen = 'http://localhost:3000';

export const proyectoDePrueba: ProyectoApi = {
    id: 901,
    nombre: 'Proyecto HU09',
    descripcion: 'Proyecto de prueba para editar sus datos.',
    portada: null,
    num_pantallas: 0,
    creado_en: '2026-12-01T12:00:00Z',
    actualizado_en: '2026-12-01T12:00:00Z',
};

export async function abrirMisProyectos(page: Page, proyecto = proyectoDePrueba) {
    const correo = process.env.CROMA_TEST_CORREO;
    const contrasena = process.env.CROMA_TEST_CONTRASENA;
    const api = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '');

    if (!correo || !contrasena || !api) {
        throw new Error('Configura las credenciales de prueba y NEXT_PUBLIC_API_URL.');
    }

    const listado: RespuestaListarProyectos = {
        total: 1,
        resultados: 1,
        proyectos: [proyecto],
    };

    await page.route(`${api}/proyectos/`, async (ruta) => {
        if (ruta.request().method() !== 'GET') {
            await ruta.fallback();
            return;
        }

        await ruta.fulfill({
            json: listado,
            headers: {
                'access-control-allow-origin': origen,
                'access-control-allow-credentials': 'true',
            },
        });
    });

    await page.goto(`${origen}/autenticacion/inicio-sesion`);
    await page.getByLabel('Correo electrónico', { exact: true }).fill(correo);
    await page.getByLabel('Contraseña', { exact: true }).fill(contrasena);
    await page.getByRole('button', { name: 'Iniciar sesión', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Mis proyectos', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: proyecto.nombre, exact: true })).toBeVisible();
}

export async function abrirEditorProyecto(page: Page, proyecto = proyectoDePrueba) {
    await abrirMisProyectos(page, proyecto);
    return abrirEditorDesdeMenu(page, proyecto);
}

export async function abrirEditorDesdeMenu(page: Page, proyecto = proyectoDePrueba) {
    await page.getByRole('button', { name: `Opciones de ${proyecto.nombre}`, exact: true }).click();
    await page.getByRole('menuitem', { name: 'Editar proyecto', exact: true }).click();

    const dialogo = page.getByRole('dialog', { name: 'Editar proyecto', exact: true });
    await expect(dialogo).toBeVisible();
    return dialogo;
}

export async function elegirPortada(page: Page, dialogo: Locator, nombreArchivo: string) {
    const [selector] = await Promise.all([
        page.waitForEvent('filechooser'),
        dialogo.getByText('Subir imagen', { exact: true }).click(),
    ]);
    await selector.setFiles(`public/tests/${nombreArchivo}`);
}
