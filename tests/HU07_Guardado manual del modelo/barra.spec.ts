import { expect, test, type Page } from '@playwright/test';
import {
    abrirProyecto, agregar, barra, boton, crearProyecto, fechaEsperada,
    guardar, obtenerPosicion, pantallas, volverAlListado,
} from './apoyo';

test('CA01 - Guardado en la barra superior', async ({ page }) => {
    // Dado que el estudiante se encuentra en "Mis proyectos".
    const id = await crearProyecto(page);
    await volverAlListado(page);

    // Cuando abre un proyecto.
    const detalle = await abrirProyecto(page, id);

    // Entonces se muestra la fecha y hora del último guardado en la barra superior.
    const encabezado = barra(page);
    const fecha = await obtenerPosicion(encabezado.getByText(
        `Último guardado: ${fechaEsperada(detalle.actualizado_en)}`, { exact: true },
    ));

    // Y debajo se muestra la advertencia sobre los cambios sin guardar.
    const aviso = await obtenerPosicion(encabezado.getByText(
        'Si sales sin guardar, pierdes tus cambios', { exact: true },
    ));
    expect(aviso.y).toBeGreaterThanOrEqual(fecha.y + fecha.height);

    // Y a su derecha, antes del avatar, aparece "Guardar" con un disquete.
    const guardar = encabezado.getByRole('button', { name: 'Guardar', exact: true });
    const posicion = await obtenerPosicion(guardar);
    const avatar = await obtenerPosicion(encabezado.getByRole('button', { name: /^Abrir menú de / }));
    await expect(guardar).toBeEnabled();
    await expect(guardar.getByTestId('icono-guardar')).toBeVisible();
    expect(posicion.x).toBeGreaterThanOrEqual(Math.max(fecha.x + fecha.width, aviso.x + aviso.width));
    expect(avatar.x).toBeGreaterThanOrEqual(posicion.x + posicion.width);
});

async function comprobarGuardadoResaltado(page: Page) {
    await expect(boton(page)).toHaveClass(/boton-primario/);
    const principal = await page.evaluate(() => {
        const muestra = document.createElement('span');
        muestra.style.color = 'var(--croma-color-principal)';
        document.body.append(muestra);
        const color = getComputedStyle(muestra).color;
        muestra.remove();
        return color;
    });
    await expect(boton(page)).toHaveCSS('background-color', principal);
}

test('CA02a - Resalta "Guardar" al agregar una pantalla', async ({ page }) => {
    // Dado que el estudiante está en un lienzo vacío sin cambios pendientes.
    await crearProyecto(page);
    await expect(boton(page)).toHaveClass(/boton-secundario/);

    // Cuando agrega una pantalla.
    await agregar(page, 'Pantalla');

    // Entonces la pantalla aparece en el lienzo y "Guardar" toma el color principal.
    await expect(pantallas(page)).toHaveCount(1);
    await comprobarGuardadoResaltado(page);
});

test('CA02b - Resalta "Guardar" al agregar un párrafo', async ({ page }) => {
    // Dado que el estudiante tiene una pantalla guardada y seleccionada.
    const id = await crearProyecto(page);
    await agregar(page, 'Pantalla');
    await guardar(page, id);
    await expect(boton(page)).toHaveClass(/boton-secundario/, { timeout: 8000 });

    // Cuando agrega un párrafo a la pantalla.
    await agregar(page, 'Párrafo');

    // Entonces el párrafo aparece en la pantalla y "Guardar" toma el color principal.
    await expect(pantallas(page)).toHaveCount(1);
    await expect(pantallas(page).locator('li')).toHaveCount(1);
    await comprobarGuardadoResaltado(page);
});
