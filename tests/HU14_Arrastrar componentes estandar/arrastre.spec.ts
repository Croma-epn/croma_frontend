import { expect, test, type Locator, type Page } from "@playwright/test";
import { prepararFormulario, prepararLienzo } from "./preparar-lienzo";

test.beforeEach(async ({ page }) => {
    await prepararLienzo(page);
});

async function mantenerControlSobreDestino(page: Page, fuente: Locator, destino: Locator) {
    await fuente.scrollIntoViewIfNeeded();

    const origen = await fuente.boundingBox();
    const cajaDestino = await destino.boundingBox();
    if (!origen || !cajaDestino) {
        throw new Error("No se pudo ubicar la herramienta o el destino del arrastre.");
    }

    const x = cajaDestino.x + cajaDestino.width / 2;
    const y = cajaDestino.y + cajaDestino.height / 2;

    await page.mouse.move(origen.x + origen.width / 2, origen.y + origen.height / 2);
    await page.mouse.down();
    await page.mouse.move(x, y, { steps: 12 });
    await page.mouse.move(x, y);
}

test("CA03 - Resalta la pantalla y agrega el control al soltarlo", async ({ page }) => {
    const herramientas = page.getByRole("complementary", {
        name: "Herramientas",
        exact: true,
    });
    const lienzo = page.getByRole("region", {
        name: "Lienzo de modelado",
        exact: true,
    });

    // Dado que el estudiante tiene una pantalla con una fila existente.
    await herramientas.getByRole("button", { name: "Pantalla", exact: true }).click();

    const pantalla = lienzo.locator("[data-pantalla-id]");
    await expect(pantalla).toBeVisible();

    await herramientas.getByRole("button", { name: "Contenido", exact: true }).click();

    const filas = pantalla.locator("ul > li");
    await expect(filas).toHaveCount(1);

    const herramientaBoton = herramientas.getByRole("button", {
        name: "Botón",
        exact: true,
    });
    const cabecera = pantalla.getByText("VC-01", { exact: true });

    // Cuando arrastra "Botón" sobre la pantalla.
    await mantenerControlSobreDestino(page, herramientaBoton, cabecera);

    // Entonces el borde se vuelve punteado antes de agregar la fila.
    try {
        await expect(pantalla).toHaveCSS("border-top-style", "dashed");
        await expect(filas).toHaveCount(1);
    } finally {
        await page.mouse.up();
    }

    // Al soltarlo, se agrega al final y queda seleccionado.
    await expect(filas).toHaveCount(2);
    await expect(filas.first()).toContainText("Contenido");

    const filaNueva = filas.last().getByRole("button");
    await expect(filaNueva).toContainText("Botón · navega");
    await expect(filaNueva).toHaveAttribute("aria-pressed", "true");
    await expect(pantalla).toHaveCSS("border-top-style", "solid");
});

test("CA04 - Selecciona la pantalla de destino y el control al soltarlo", async ({ page }) => {
    const herramientas = page.getByRole("complementary", {
        name: "Herramientas",
        exact: true,
    });
    const lienzo = page.getByRole("region", {
        name: "Lienzo de modelado",
        exact: true,
    });

    // Dado que hay dos pantallas y la segunda está seleccionada.
    const herramientaPantalla = herramientas.getByRole("button", {
        name: "Pantalla",
        exact: true,
    });

    await herramientaPantalla.click();
    await herramientaPantalla.click();

    const pantallas = lienzo.locator(".react-flow__node");
    const primera = pantallas.filter({ hasText: "VC-01" });
    const segunda = pantallas.filter({ hasText: "VC-02" });

    await expect(primera).toBeVisible();
    await expect(segunda).toHaveClass(/\bselected\b/);
    await expect(primera).not.toHaveClass(/\bselected\b/);

    // Cuando suelta "Botón" sobre la pantalla que no estaba seleccionada.
    await herramientas.getByRole("button", { name: "Botón", exact: true })
        .dragTo(primera.getByText("VC-01", { exact: true }));

    // Entonces el botón se agrega a VC-01 y ambos quedan seleccionados.
    const filaNueva = primera.getByRole("button", {
        name: /Botón · navega/,
    });

    await expect(filaNueva).toBeVisible();
    await expect(filaNueva).toHaveAttribute("aria-pressed", "true");
    await expect(primera).toHaveClass(/\bselected\b/);
    await expect(segunda).not.toHaveClass(/\bselected\b/);
    await expect(segunda.getByText("Arrastra componentes aquí", { exact: true }))
        .toBeVisible();
});

async function verificarResaltadoYSoltar(
    page: Page,
    pantalla: Locator,
    formulario: Locator,
    texto: string,
    tipo: string,
) {
    const filas = formulario.locator(":scope > ul > li");

    try {
        await expect(formulario).toHaveCSS("border-top-style", "dashed");
        await expect(pantalla).not.toHaveCSS("border-top-style", "dashed");
        await expect(filas).toHaveCount(1);
    } finally {
        await page.mouse.up();
    }

    await expect(filas).toHaveCount(2);
    await expect(pantalla.locator(":scope > ul > li")).toHaveCount(1);
    await expect(filas.first().getByRole("button")).toHaveAttribute("aria-pressed", "false");

    const filaNueva = filas.last().getByRole("button");
    await expect(filaNueva.locator("span")).toHaveText([texto, tipo]);
    await expect(filaNueva).toHaveAttribute("aria-pressed", "true");
    await expect(formulario).toHaveCSS("border-top-style", "solid");
}

test("CA08a - Agrega Campo de texto al arrastrarlo a un formulario", async ({ page }) => {
    // Dado que el estudiante tiene un formulario con un campo.
    const { herramientas, pantalla, formulario } = await prepararFormulario(page);
    const titulo = formulario.getByRole("button", { name: "Formulario 1", exact: true });

    // Cuando arrastra "Campo de texto" sobre el formulario.
    const fuente = herramientas.getByRole("button", { name: "Campo de texto", exact: true });
    await mantenerControlSobreDestino(page, fuente, titulo);

    // Entonces el formulario se resalta y el campo nuevo queda al final y seleccionado al soltar.
    await verificarResaltadoYSoltar(page, pantalla, formulario, "Campo de texto", "Campo de texto");
});

test("CA08b - Agrega Campo de selección al arrastrarlo a un formulario", async ({ page }) => {
    // Dado que el estudiante tiene un formulario con un campo.
    const { herramientas, pantalla, formulario } = await prepararFormulario(page);
    const titulo = formulario.getByRole("button", { name: "Formulario 1", exact: true });

    // Cuando arrastra "Campo de selección" sobre el formulario.
    const fuente = herramientas.getByRole("button", { name: "Campo de selección", exact: true });
    await mantenerControlSobreDestino(page, fuente, titulo);

    // Entonces el formulario se resalta y el campo nuevo queda al final y seleccionado al soltar.
    await verificarResaltadoYSoltar(page, pantalla, formulario, "Campo de selección", "Campo de selección");
});

test("CA08c - Agrega Botón de envío al arrastrarlo a un formulario", async ({ page }) => {
    // Dado que el estudiante tiene un formulario con un campo.
    const { herramientas, pantalla, formulario } = await prepararFormulario(page);
    const titulo = formulario.getByRole("button", { name: "Formulario 1", exact: true });

    // Cuando arrastra "Botón" sobre el formulario.
    const fuente = herramientas.getByRole("button", { name: "Botón", exact: true });
    await mantenerControlSobreDestino(page, fuente, titulo);

    // Entonces el formulario se resalta y el botón de envío queda al final y seleccionado al soltar.
    await verificarResaltadoYSoltar(page, pantalla, formulario, "Botón", "Botón · envía datos");
});

async function registrarEfectoDeArrastre(destino: Locator) {
    // Lee dropEffect después de que el lienzo procese el evento dragover.
    await destino.evaluate((elemento) => {
        window.addEventListener("dragover", (evento) => {
            if (evento.target instanceof Node && elemento.contains(evento.target)) {
                elemento.setAttribute(
                    "data-efecto-arrastre-prueba",
                    evento.dataTransfer?.dropEffect ?? "",
                );
            }
        });
    });
}

test("CA13 - Rechaza Contenido al soltarlo sobre un formulario", async ({ page }) => {
    // Dado que el estudiante tiene una pantalla con un formulario y un campo.
    const { herramientas, formulario, filasPantalla, filasFormulario } =
        await prepararFormulario(page);

    const titulo = formulario.getByRole("button", {
        name: "Formulario 1",
        exact: true,
    });

    await registrarEfectoDeArrastre(formulario);

    // Cuando arrastra "Contenido" sobre el formulario.
    const fuente = herramientas.getByRole("button", {
        name: "Contenido",
        exact: true,
    });
    await mantenerControlSobreDestino(page, fuente, titulo);

    // Entonces el destino está prohibido y el formulario no se resalta.
    try {
        await expect(formulario).toHaveAttribute("data-efecto-arrastre-prueba", "none");
        await expect(formulario).toHaveCSS("border-top-style", "solid");
    } finally {
        await page.mouse.up();
    }

    // Y al soltar aparece el aviso sin agregar ningún control.
    await expect(
        page.getByText("«Contenido» va directo en la pantalla.", { exact: true }),
    ).toBeVisible();
    await expect(filasPantalla).toHaveCount(1);
    await expect(filasFormulario).toHaveCount(1);
});

test("CA14 - Rechaza un control al soltarlo en el fondo del lienzo", async ({ page }) => {
    // Dado que el estudiante se encuentra en un lienzo vacío.
    const herramientas = page.getByRole("complementary", {
        name: "Herramientas",
        exact: true,
    });
    const lienzo = page.getByRole("region", {
        name: "Lienzo de modelado",
        exact: true,
    });
    const fondo = lienzo.locator(".react-flow__pane");
    const pantallas = lienzo.locator("[data-pantalla-id]");

    await expect(fondo).toBeVisible();
    await expect(pantallas).toHaveCount(0);
    await registrarEfectoDeArrastre(fondo);

    // Cuando arrastra "Botón" sobre el fondo del lienzo.
    const fuente = herramientas.getByRole("button", { name: "Botón", exact: true });
    await mantenerControlSobreDestino(page, fuente, fondo);

    // Entonces el navegador marca el destino como prohibido.
    try {
        await expect(fondo).toHaveAttribute("data-efecto-arrastre-prueba", "none");
    } finally {
        await page.mouse.up();
    }

    // Y al soltar aparece el aviso y el lienzo permanece vacío.
    await expect(
        page.getByText("Suelta el componente dentro de una pantalla.", { exact: true }),
    ).toBeVisible();
    await expect(pantallas).toHaveCount(0);
    await expect(lienzo.getByText("Lienzo de modelado · 0 elementos", { exact: true }))
        .toBeVisible();
});
