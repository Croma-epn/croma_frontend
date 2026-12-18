import { expect, test, type Page } from '@playwright/test';
import { agregar, barra, boton, crearProyecto, fechaEsperada, guardar, pausarGuardado, urlModelo } from './apoyo';

const acciones = [
    ['a', 'el botón "Guardar"', (page: Page) => boton(page).click()],
    ['b', 'Ctrl + S', (page: Page) => page.keyboard.press('Control+s')],
    ['c', 'Cmd + S', (page: Page) => page.keyboard.press('Meta+s')],
] as const;

for (const [letra, nombre, pulsar] of acciones) {
    test(`CA03${letra} - Muestra "Guardando…" al pulsar ${nombre}`, async ({ page }) => {
        // Dado que el estudiante tiene cambios pendientes.
        const id = await crearProyecto(page);
        await agregar(page, 'Pantalla');
        const liberar = await pausarGuardado(page, id);
        const respuesta = page.waitForResponse(r => r.url() === urlModelo(id) && r.request().method() === 'PUT');

        // Cuando solicita guardar y el servidor aún no responde.
        await pulsar(page);
        try {
            // Entonces "Guardando…" queda deshabilitado y el ícono gira.
            await expect(boton(page)).toHaveAccessibleName('Guardando…');
            await expect(boton(page)).toBeDisabled();
            const icono = boton(page).getByTestId('icono-guardando');
            await expect(icono).toBeVisible();
            await expect(icono).toHaveCSS('animation-name', 'spin');
            await expect(icono).toHaveCSS('animation-play-state', 'running');
        } finally {
            liberar();
        }
        expect((await respuesta).status()).toBe(200);
    });
}

test('CA04 - Confirma el guardado y actualiza la fecha del encabezado', async ({ page }) => {
    // Dado que el estudiante agregó una pantalla.
    const id = await crearProyecto(page);
    await agregar(page, 'Pantalla');

    // Cuando el servidor confirma el guardado.
    const { fecha } = await guardar(page, id);

    // Entonces aparece el visto y la fecha corresponde a la respuesta del servidor.
    await expect(boton(page).getByTestId('icono-guardado')).toBeVisible();
    const hora = barra(page).locator('time');
    await expect(hora).toHaveAttribute('datetime', fecha);
    await expect(hora).toHaveText(fechaEsperada(fecha));

    // Y después vuelve a mostrarse "Guardar" con fondo blanco.
    await hora.hover(); // Retirar el puntero del botón para medir su color en reposo.
    await expect(boton(page)).toHaveAccessibleName('Guardar', { timeout: 8000 });
    await expect(boton(page)).toHaveCSS('background-color', 'rgb(255, 255, 255)');
});

for (const [letra, nombre, pulsar] of acciones) {
    test(`CA06${letra} - Confirma sin cambios al pulsar ${nombre}`, async ({ page }) => {
        // Dado que el estudiante abrió un proyecto sin cambios pendientes.
        const id = await crearProyecto(page);
        const peticiones: string[] = [];
        page.on('request', solicitud => {
            if (solicitud.method() === 'PUT' && solicitud.url() === urlModelo(id)) {
                peticiones.push(solicitud.url());
            }
        });
        // Registrar también estados breves que podrían desaparecer antes de la aserción.
        const historial = await boton(page).evaluateHandle(elemento => {
            const estados: (string | null)[] = [];
            new MutationObserver(cambios => {
                for (const cambio of cambios) estados.push(cambio.oldValue);
            }).observe(elemento, { attributeFilter: ['aria-busy'], attributeOldValue: true });
            return estados;
        });

        // Cuando solicita guardar.
        await pulsar(page);

        // Entonces se confirma sin pasar por "Guardando…" ni enviar el modelo.
        await expect(boton(page)).toHaveAccessibleName('Ya todo está guardado');
        await expect(boton(page)).toHaveAttribute('aria-busy', 'false');
        expect(await historial.jsonValue()).not.toContain('true');
        expect(peticiones).toHaveLength(0);
    });
}
