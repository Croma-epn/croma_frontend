import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    const correo = process.env.CROMA_TEST_VACIO_CORREO;
    const contrasena = process.env.CROMA_TEST_VACIO_CONTRASENA;

    if (!correo || !contrasena) {
        throw new Error('Configura las credenciales de la cuenta sin proyectos.');
    }

    await page.goto('http://localhost:3000/autenticacion/inicio-sesion');
    await page.getByLabel('Correo electrónico', { exact: true }).fill(correo);
    await page.getByLabel('Contraseña', { exact: true }).fill(contrasena);
    await page.getByRole('button', { name: 'Iniciar sesión', exact: true }).click();

    await expect(
        page.getByRole('heading', { name: 'Mis proyectos', exact: true }),
    ).toBeVisible();
});

test('CA03 - Muestra el estado vacío en la vista de tablero', async ({ page }) => {
    // Dado que el estudiante inició sesión con una cuenta sin proyectos.

    // Cuando se carga "Mis proyectos", la vista de tablero está seleccionada.
    await expect(
        page.getByRole('button', { name: 'Vista de tablero', pressed: true }),
    ).toBeVisible();

    // Entonces se muestra la tarjeta "Crear proyecto" y ninguna tarjeta de proyecto.
    const crearProyecto = page.getByRole('link', { name: 'Crear proyecto', exact: true });
    await expect(crearProyecto).toBeVisible();
    await expect(crearProyecto.locator('..')).toHaveCSS('display', 'grid');
    await expect(
        page.locator('a[href^="/proyecto/"]:not([href="/proyecto/crear"])'),
    ).toHaveCount(0);

    // Y aparecen el título, el mensaje y el conteo del estado vacío.
    await expect(
        page.getByRole('heading', { name: 'Aún no tienes proyectos', exact: true }),
    ).toBeVisible();
    await expect(
        page.getByText('Crea tu primer proyecto con el botón «Crear proyecto».', { exact: true }),
    ).toBeVisible();
    await expect(page.getByText('0 proyectos', { exact: true })).toBeVisible();
});

test('CA04 - Muestra el estado vacío en la vista de lista', async ({ page }) => {
    // Dado que el estudiante inició sesión con una cuenta sin proyectos.
    const botonLista = page.getByRole('button', { name: 'Vista de lista', exact: true });
    const crearProyecto = page.getByRole('link', { name: 'Crear proyecto', exact: true });

    // Cuando se carga "Mis proyectos" con la vista de lista seleccionada.
    await botonLista.click();
    await page.reload();
    await expect(botonLista).toHaveAttribute('aria-pressed', 'true');

    // Entonces se muestra la fila "Crear proyecto" y ninguna fila de proyecto.
    await expect(crearProyecto).toBeVisible();
    const contenedor = crearProyecto.locator('..');
    await expect(contenedor).toHaveCSS('display', 'flex');
    await expect(contenedor).toHaveCSS('flex-direction', 'column');
    await expect(
        page.locator('a[href^="/proyecto/"]:not([href="/proyecto/crear"])'),
    ).toHaveCount(0);

    // Y aparecen el título, el mensaje y el conteo del estado vacío.
    await expect(
        page.getByRole('heading', { name: 'Aún no tienes proyectos', exact: true }),
    ).toBeVisible();
    await expect(
        page.getByText('Crea tu primer proyecto con el botón «Crear proyecto».', { exact: true }),
    ).toBeVisible();
    await expect(page.getByText('0 proyectos', { exact: true })).toBeVisible();
});