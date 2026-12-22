import { expect, test, type Page } from '@playwright/test';
import type { RespuestaListarProyectos } from '../../src/interfaces/proyecto/proyecto';

test.beforeEach(async ({ page }) => {
    const correo = process.env.CROMA_TEST_CORREO;
    const contrasena = process.env.CROMA_TEST_CONTRASENA;

    if (!correo || !contrasena) {
        throw new Error('Configura las credenciales de prueba.');
    }

    await page.goto('http://localhost:3000/autenticacion/inicio-sesion');
    await page.getByLabel('Correo electrónico', { exact: true }).fill(correo);
    await page.getByLabel('Contraseña', { exact: true }).fill(contrasena);
    // Completar la carga inicial antes de que un test recargue la página.
    // Así su waitForResponse no captura una respuesta pendiente del login.
    const listadoInicial = page.waitForResponse((respuesta) =>
        new URL(respuesta.url()).pathname === '/proyectos/' &&
        respuesta.request().method() === 'GET' &&
        respuesta.request().resourceType() === 'fetch'
    ).then(async (respuesta) => {
        expect(respuesta.status()).toBe(200);
        await respuesta.body();
    });

    await Promise.all([
        listadoInicial,
        page.getByRole('button', { name: 'Iniciar sesión', exact: true }).click(),
    ]);

    await expect(
        page.getByRole('heading', { name: 'Mis proyectos', exact: true }),
    ).toBeVisible();
});

// Otras pruebas pueden crear proyectos en la misma cuenta entre recargas.
async function recargarListado(page: Page): Promise<RespuestaListarProyectos> {
    const [respuesta] = await Promise.all([
        page.waitForResponse((respuesta) =>
            new URL(respuesta.url()).pathname === '/proyectos/' &&
            respuesta.request().method() === 'GET' &&
            respuesta.request().resourceType() === 'fetch'
        ),
        page.reload(),
    ]);

    expect(respuesta.status(), 'La API debe devolver el listado de proyectos').toBe(200);

    return respuesta.json();
}

test('CA01 - Muestra los proyectos con su portada o iniciales en el tablero por defecto', async ({ page }) => {
    // Dado que el estudiante inició sesión, cuando vuelve a cargar "Mis proyectos".
    const listado = await recargarListado(page);

    expect(
        listado.proyectos.length,
        'La cuenta de prueba debe tener al menos un proyecto',
    ).toBeGreaterThan(0);

    // Entonces se muestra el tablero por defecto con el total de proyectos.
    await expect(
        page.getByRole('button', { name: 'Vista de tablero', pressed: true }),
    ).toBeVisible();

    const unidad = listado.total === 1 ? 'proyecto' : 'proyectos';
    await expect(
        page.getByText(`${listado.total} ${unidad}`, { exact: true }),
    ).toBeVisible();

    const tarjetas = page.getByRole('article');
    await expect(tarjetas).toHaveCount(listado.total);

    const formatoFecha = new Intl.DateTimeFormat('es-EC', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
        timeZone: 'America/Guayaquil',
    });

    // Y cada proyecto muestra su portada o sus iniciales, junto con sus datos.
    for (const proyecto of listado.proyectos) {
        const tarjeta = tarjetas.filter({ has: page.locator(`a[href="/proyecto/${proyecto.id}"]`) });

        await expect(
            tarjeta.getByRole('heading', { name: proyecto.nombre, exact: true }),
        ).toBeVisible();

        if (proyecto.portada) {
            const portada = tarjeta.getByRole('img', {
                name: `Portada de ${proyecto.nombre}`,
                exact: true,
            });

            await expect(portada).toBeVisible();
            await expect.poll(
                () => portada.evaluate((imagen: HTMLImageElement) => imagen.naturalWidth),
                { message: `Debe cargar la portada de «${proyecto.nombre}»` },
            ).toBeGreaterThan(0);
        } else {
            const iniciales = proyecto.nombre
                .trim()
                .split(/\s+/)
                .slice(0, 2)
                .map((palabra) => palabra.charAt(0))
                .join('')
                .toLocaleUpperCase('es');

            await expect(
                tarjeta.locator('span[aria-hidden="true"]').getByText(iniciales, { exact: true }),
            ).toBeVisible();
        }

        const descripcion = proyecto.descripcion ||
            'Sin descripción. Abre el proyecto para comenzar a modelar sus pantallas.';
        const fecha = formatoFecha.format(new Date(proyecto.actualizado_en));
        const pantallas = proyecto.num_pantallas === 1 ? 'pantalla' : 'pantallas';

        await expect(tarjeta.getByText(descripcion, { exact: true })).toBeVisible();
        await expect(tarjeta.locator('time')).toHaveText(fecha);
        await expect(
            tarjeta.locator('span').filter({ has: page.locator('time') }),
        ).toHaveText(`Último guardado: ${fecha}`);
        await expect(
            tarjeta.getByText(`${proyecto.num_pantallas} ${pantallas}`, { exact: true }),
        ).toBeVisible();
    }
});

test('CA02 - Cambia la vista y conserva la selección al recargar', async ({ page }) => {
    const botonLista = page.getByRole('button', { name: 'Vista de lista', exact: true });
    const botonTablero = page.getByRole('button', { name: 'Vista de tablero', exact: true });
    const crearProyecto = page.getByRole('link', { name: 'Crear proyecto', exact: true });
    const contenedor = crearProyecto.locator('..');
    const proyectos = page.locator('a[href^="/proyecto/"]:not([href="/proyecto/crear"])');

    // Dado que el estudiante está en "Mis proyectos" y tiene proyectos visibles.
    await expect(proyectos.first()).toBeVisible();
    const total = await proyectos.count();

    // Cuando pulsa "Vista de lista".
    await botonLista.click();

    // Entonces se muestran los proyectos en filas.
    await expect(botonLista).toHaveAttribute('aria-pressed', 'true');
    await expect(contenedor).toHaveCSS('display', 'flex');
    await expect(contenedor).toHaveCSS('flex-direction', 'column');
    await expect(proyectos).toHaveCount(total);

    // Y al volver a cargar la página, se mantiene la lista.
    const { total: totalLista } = await recargarListado(page);
    await expect(botonLista).toHaveAttribute('aria-pressed', 'true');
    await expect(contenedor).toHaveCSS('display', 'flex');
    await expect(contenedor).toHaveCSS('flex-direction', 'column');
    await expect(proyectos).toHaveCount(totalLista);

    // Cuando pulsa "Vista de tablero", los proyectos vuelven a la cuadrícula.
    await botonTablero.click();
    await expect(botonTablero).toHaveAttribute('aria-pressed', 'true');
    await expect(contenedor).toHaveCSS('display', 'grid');
    await expect(proyectos).toHaveCount(totalLista);

    // Y al volver a cargar la página, se mantiene el tablero.
    const { total: totalTablero } = await recargarListado(page);
    await expect(botonTablero).toHaveAttribute('aria-pressed', 'true');
    await expect(contenedor).toHaveCSS('display', 'grid');
    await expect(proyectos).toHaveCount(totalTablero);
});

test('CA05 - Abre el lienzo de un proyecto desde el tablero', async ({ page }) => {
    // Dado que el estudiante está en "Mis proyectos" en la vista de tablero.
    await expect(
        page.getByRole('button', { name: 'Vista de tablero', pressed: true }),
    ).toBeVisible();

    const tarjeta = page
        .locator('a[href^="/proyecto/"]:not([href="/proyecto/crear"])')
        .first();

    await expect(tarjeta).toBeVisible();
    const rutaProyecto = await tarjeta.getAttribute('href');

    if (!rutaProyecto) {
        throw new Error('La tarjeta debe tener un enlace al proyecto.');
    }

    const urlProyecto = new URL(rutaProyecto, page.url()).href;

    // Cuando pulsa la tarjeta del proyecto.
    await tarjeta.click();

    // Entonces se abre el lienzo del proyecto seleccionado.
    await expect(page).toHaveURL(urlProyecto);
    await expect(
        page.getByRole('region', { name: 'Lienzo de modelado', exact: true }),
    ).toBeVisible();
});

test('CA06 - Busca proyectos por nombre y descripción', async ({ page }) => {
    // Dado que el estudiante está en "Mis proyectos" y su cuenta tiene proyectos.
    const [respuesta] = await Promise.all([
        page.waitForResponse((respuesta) =>
            new URL(respuesta.url()).pathname === '/proyectos/' &&
            respuesta.request().method() === 'GET' &&
            respuesta.request().resourceType() === 'fetch'
        ),
        page.reload(),
    ]);

    expect(respuesta.status()).toBe(200);

    const listado: RespuestaListarProyectos = await respuesta.json();
    const proyectoConNombre = listado.proyectos[0];
    const proyectoConDescripcion = listado.proyectos.find(({ nombre, descripcion }) => {
        const texto = descripcion.trim().toLocaleLowerCase('es');
        return texto !== '' && !nombre.toLocaleLowerCase('es').includes(texto);
    });

    if (!proyectoConNombre || !proyectoConDescripcion) {
        throw new Error(
            'La cuenta debe tener un proyecto con una descripción que no esté contenida en su nombre.',
        );
    }

    const buscador = page.getByRole('searchbox', { name: 'Buscar proyectos', exact: true });
    const crearProyecto = page.getByRole('link', { name: 'Crear proyecto', exact: true });
    const tarjetas = page.locator('a[href^="/proyecto/"]:not([href="/proyecto/crear"])');

    await expect(tarjetas).toHaveCount(listado.total);

    for (const texto of [proyectoConNombre.nombre, proyectoConDescripcion.descripcion]) {
        // Cuando escribe un nombre o una descripción en "Buscar proyectos…".
        await buscador.fill(texto.trim());

        const consulta = texto.trim().toLocaleLowerCase('es');
        const coincidencias = listado.proyectos.filter(({ nombre, descripcion }) =>
            nombre.toLocaleLowerCase('es').includes(consulta) ||
            descripcion.toLocaleLowerCase('es').includes(consulta)
        );

        // Entonces solo aparecen los proyectos que coinciden.
        await expect(tarjetas).toHaveCount(coincidencias.length);
        for (const proyecto of coincidencias) {
            await expect(page.locator(`a[href="/proyecto/${proyecto.id}"]`)).toBeVisible();
        }

        // Y la tarjeta "Crear proyecto" sigue visible y el conteo se actualiza a "X de Y".
        await expect(crearProyecto).toBeVisible();
        await expect(
            page.getByText(`${coincidencias.length} de ${listado.total}`, { exact: true }),
        ).toBeVisible();
    }
});

test('CA07 - Muestra el estado de búsqueda sin resultados', async ({ page }) => {
    // Dado que el estudiante está en "Mis proyectos" y ve sus tarjetas.
    const tarjetas = page.locator('a[href^="/proyecto/"]:not([href="/proyecto/crear"])');
    await expect(tarjetas.first()).toBeVisible();

    // Cuando busca un texto que no coincide con ningún proyecto.
    const texto = `sin-coincidencias-${Date.now()}`;
    await page.getByRole('searchbox', { name: 'Buscar proyectos', exact: true }).fill(texto);

    // Entonces se muestra el título y el mensaje con el texto buscado.
    await expect(
        page.getByRole('heading', { name: 'Sin resultados', exact: true }),
    ).toBeVisible();
    await expect(
        page.getByText(`No encontramos proyectos que coincidan con «${texto}».`, { exact: true }),
    ).toBeVisible();

    // Y la tarjeta "Crear proyecto" sigue visible mientras las tarjetas quedan ocultas.
    await expect(
        page.getByRole('link', { name: 'Crear proyecto', exact: true }),
    ).toBeVisible();
    await expect(tarjetas).toHaveCount(0);
});

test('CA08 - Ordena los proyectos por fecha y conserva el orden al recargar', async ({ page }) => {
    // Dado que el estudiante está en "Mis proyectos" y ve sus tarjetas.
    const tarjetas = page.getByRole('article');
    const fechas = tarjetas.locator('time');
    const botonOrden = page.getByRole('button', { name: /^Ordenar por:/ });

    await expect(tarjetas.first()).toBeVisible();

    const leerFechas = () => fechas.evaluateAll((elementos) =>
        elementos.map((elemento) => Date.parse(elemento.getAttribute('datetime') ?? ''))
    );

    const fechasIniciales = await leerFechas();
    expect(fechasIniciales.every(Number.isFinite)).toBe(true);
    expect(
        new Set(fechasIniciales).size,
        'La cuenta debe tener proyectos con al menos dos fechas de modificación distintas',
    ).toBeGreaterThan(1);

    const deMasAntiguoAMasReciente = [...fechasIniciales].sort((a, b) => a - b);

    // Cuando pulsa "Ordenar por" y elige "Más antiguos" bajo "Fecha de modificación".
    await botonOrden.click();
    await expect(page.getByText('Fecha de modificación', { exact: true })).toBeVisible();
    await page.getByRole('menuitemradio', { name: 'Más antiguos', exact: true }).click();

    // Entonces el botón muestra la opción y los proyectos van del más antiguo al más reciente.
    await expect(botonOrden).toHaveAccessibleName('Ordenar por: Más antiguos');
    await expect.poll(leerFechas).toEqual(deMasAntiguoAMasReciente);

    // Y al volver a cargar "Mis proyectos", se conserva el mismo orden.
    const [respuesta] = await Promise.all([
        page.waitForResponse((respuesta) =>
            new URL(respuesta.url()).pathname === '/proyectos/' &&
            respuesta.request().method() === 'GET' &&
            respuesta.request().resourceType() === 'fetch'
        ),
        page.reload(),
    ]);
    expect(respuesta.status()).toBe(200);

    // Otras pruebas pueden crear proyectos en la misma cuenta mientras se ejecuta este caso.
    const listado: RespuestaListarProyectos = await respuesta.json();
    const fechasRecargadas = listado.proyectos.map(({ actualizado_en }) => Date.parse(actualizado_en));
    const antiguasPrimero = [...fechasRecargadas].sort((a, b) => a - b);
    const recientesPrimero = [...antiguasPrimero].reverse();

    await expect(botonOrden).toHaveAccessibleName('Ordenar por: Más antiguos');
    await expect.poll(leerFechas).toEqual(antiguasPrimero);

    // Cuando elige "Más recientes", el botón se actualiza y el orden se invierte.
    await botonOrden.click();
    await page.getByRole('menuitemradio', { name: 'Más recientes', exact: true }).click();

    await expect(botonOrden).toHaveAccessibleName('Ordenar por: Más recientes');
    await expect.poll(leerFechas).toEqual(recientesPrimero);
});

test('CA09 - Vuelve a Mis proyectos desde Crear proyecto al pulsar el logo Croma', async ({ page }) => {
    // Dado que el estudiante está en la pantalla "Crear proyecto".
    await page.getByRole('link', { name: 'Crear proyecto', exact: true }).click();
    await expect(page).toHaveURL(/\/proyecto\/crear$/);
    await expect(
        page.getByRole('heading', { name: 'Crear proyecto', exact: true }),
    ).toBeVisible();

    // Cuando pulsa el logo "Croma" de la barra superior.
    await page.getByRole('link', { name: 'Croma, mis proyectos', exact: true }).click();

    // Entonces vuelve a la página "Mis proyectos".
    await expect(page).toHaveURL(/\/proyectos$/);
    await expect(
        page.getByRole('heading', { name: 'Mis proyectos', exact: true }),
    ).toBeVisible();
});
