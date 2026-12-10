import { expect, test, type Page } from "@playwright/test";
import { prepararFormulario, prepararLienzo } from "./preparar-lienzo";

test.beforeEach(async ({ page }) => {
    await prepararLienzo(page);
});

test("CA02 - Agrega Botón y Contenido por clic a la pantalla seleccionada", async ({ page }) => {
    const herramientas = page.getByRole("complementary", {
        name: "Herramientas",
        exact: true,
    });
    const lienzo = page.getByRole("region", {
        name: "Lienzo de modelado",
        exact: true,
    });

    // Dado que el estudiante tiene una pantalla seleccionada.
    await herramientas.getByRole("button", { name: "Pantalla", exact: true }).click();

    const pantalla = lienzo.locator(".react-flow__node.selected");
    await expect(pantalla.getByText("Nueva pantalla 1", { exact: true })).toBeVisible();

    const filas = pantalla.locator("ul > li");

    // Cuando pulsa "Botón", aparece la primera fila y queda seleccionada.
    await herramientas.getByRole("button", { name: "Botón", exact: true }).click();

    await expect(filas).toHaveCount(1);
    const filaBoton = filas.first().getByRole("button");
    await expect(filaBoton.locator("svg")).toBeVisible();
    await expect(filaBoton.locator("span")).toHaveText(["Botón", "Botón · navega"]);
    await expect(filaBoton).toHaveAttribute("aria-pressed", "true");

    // Cuando pulsa "Contenido", se agrega al final y toma la selección.
    await herramientas.getByRole("button", { name: "Contenido", exact: true }).click();

    await expect(filas).toHaveCount(2);
    const filaContenido = filas.last().getByRole("button");
    await expect(filaContenido.locator("svg")).toBeVisible();
    await expect(filaContenido.locator("span")).toHaveText(["Contenido", "Contenido"]);
    await expect(filaContenido).toHaveAttribute("aria-pressed", "true");

    await expect(filaBoton).toHaveAttribute("aria-pressed", "false");
});

test("CA05 - Agrega un control a la pantalla con un componente suelto seleccionado", async ({ page }) => {
    const herramientas = page.getByRole("complementary", {
        name: "Herramientas",
        exact: true,
    });
    const lienzo = page.getByRole("region", {
        name: "Lienzo de modelado",
        exact: true,
    });

    // Dado que hay una pantalla con una fila suelta seleccionada.
    await herramientas.getByRole("button", { name: "Pantalla", exact: true }).click();
    await herramientas.getByRole("button", { name: "Contenido", exact: true }).click();

    const pantalla = lienzo.locator("[data-pantalla-id]");
    const filas = pantalla.locator(":scope > ul > li");

    await expect(filas).toHaveCount(1);
    const contenido = filas.first().getByRole("button");
    await expect(contenido).toHaveText("ContenidoContenido");
    await expect(contenido).toHaveAttribute("aria-pressed", "true");

    // Cuando pulsa "Botón" con la fila de Contenido seleccionada.
    await herramientas.getByRole("button", { name: "Botón", exact: true }).click();

    // Entonces el botón queda al final de la pantalla y toma la selección.
    await expect(filas).toHaveCount(2);
    await expect(contenido).toHaveAttribute("aria-pressed", "false");

    const botonNuevo = filas.last().getByRole("button");
    await expect(botonNuevo).toContainText("Botón · navega");
    await expect(botonNuevo).toHaveAttribute("aria-pressed", "true");
});

test("CA06a - Agrega un campo de selección con el formulario seleccionado", async ({ page }) => {
    // Dado que el estudiante tiene seleccionado un formulario.
    const { formulario, filasPantalla, filasFormulario, pulsarHerramienta } = await prepararFormulario(page);
    const titulo = formulario.getByRole("button", { name: "Formulario 1", exact: true });
    await titulo.click();
    await expect(titulo).toHaveAttribute("aria-pressed", "true");

    // Cuando pulsa "Campo de selección" en Herramientas.
    await pulsarHerramienta("Campo de selección");

    // Entonces el campo queda al final del mismo formulario y seleccionado.
    await expect(filasPantalla).toHaveCount(1);
    await expect(filasFormulario).toHaveCount(2);
    const campoNuevo = filasFormulario.last().getByRole("button");
    await expect(campoNuevo).toContainText("Campo de selección");
    await expect(campoNuevo).toHaveAttribute("aria-pressed", "true");
    await expect(titulo).toHaveAttribute("aria-pressed", "false");
});

test("CA06b - Agrega un botón de envío con un campo seleccionado", async ({ page }) => {
    // Dado que el estudiante tiene seleccionado un campo del formulario.
    const { filasPantalla, filasFormulario, pulsarHerramienta } = await prepararFormulario(page);
    const campo = filasFormulario.first().getByRole("button");
    await campo.click();
    await expect(campo).toHaveAttribute("aria-pressed", "true");

    // Cuando pulsa "Botón" en Herramientas.
    await pulsarHerramienta("Botón");

    // Entonces aparece al final del formulario como "Botón · envía datos" y queda seleccionado.
    await expect(filasPantalla).toHaveCount(1);
    await expect(filasFormulario).toHaveCount(2);
    const botonNuevo = filasFormulario.last().getByRole("button");
    await expect(botonNuevo).toContainText("Botón · envía datos");
    await expect(botonNuevo).toHaveAttribute("aria-pressed", "true");
    await expect(campo).toHaveAttribute("aria-pressed", "false");
});

test("CA06c - Agrega un campo de texto con un botón de envío seleccionado", async ({ page }) => {
    // Dado que el estudiante tiene seleccionado un botón de envío del formulario.
    const { formulario, filasPantalla, filasFormulario, pulsarHerramienta } = await prepararFormulario(page);
    await pulsarHerramienta("Botón");
    await expect(filasFormulario).toHaveCount(2);
    const botonEnvio = formulario.getByRole("button", { name: /Botón · envía datos/ });
    await botonEnvio.click();
    await expect(botonEnvio).toHaveAttribute("aria-pressed", "true");

    // Cuando pulsa "Campo de texto" en Herramientas.
    await pulsarHerramienta("Campo de texto");

    // Entonces el campo queda al final del mismo formulario y seleccionado.
    await expect(filasPantalla).toHaveCount(1);
    await expect(filasFormulario).toHaveCount(3);
    const campoNuevo = filasFormulario.last().getByRole("button");
    await expect(campoNuevo).toContainText("Campo de texto");
    await expect(campoNuevo).toHaveAttribute("aria-pressed", "true");
    await expect(botonEnvio).toHaveAttribute("aria-pressed", "false");
});

async function prepararFormularioParaContenido(page: Page) {
    const { formulario, filasPantalla, filasFormulario, pulsarHerramienta } = await prepararFormulario(page);

    async function verificarContenidoFueraDelFormulario(cantidadDentro: number) {
        await expect(filasPantalla).toHaveCount(2);
        await expect(filasPantalla.first()).toContainText("Formulario 1");
        await expect(filasFormulario).toHaveCount(cantidadDentro);

        const contenido = filasPantalla.last().getByRole("button");
        await expect(contenido.locator("span")).toHaveText(["Contenido", "Contenido"]);
        await expect(contenido).toHaveAttribute("aria-pressed", "true");
    }

    return { formulario, pulsarHerramienta, verificarContenidoFueraDelFormulario };
}

test("CA07a - Agrega Contenido fuera del formulario con el formulario seleccionado", async ({ page }) => {
    // Dado que el estudiante tiene seleccionado un formulario.
    const { formulario, pulsarHerramienta, verificarContenidoFueraDelFormulario } =
        await prepararFormularioParaContenido(page);

    const titulo = formulario.getByRole("button", {
        name: "Formulario 1",
        exact: true,
    });
    await titulo.click();
    await expect(titulo).toHaveAttribute("aria-pressed", "true");

    // Cuando pulsa "Contenido" en Herramientas.
    await pulsarHerramienta("Contenido");

    // Entonces Contenido queda seleccionado al final de la pantalla, fuera del formulario.
    await verificarContenidoFueraDelFormulario(1);
    await expect(titulo).toHaveAttribute("aria-pressed", "false");
});

test("CA07b - Agrega Contenido fuera del formulario con un campo seleccionado", async ({ page }) => {
    // Dado que el estudiante tiene seleccionado un campo del formulario.
    const { formulario, pulsarHerramienta, verificarContenidoFueraDelFormulario } =
        await prepararFormularioParaContenido(page);

    const campo = formulario.getByRole("button", {
        name: "Campo de texto Campo de texto",
        exact: true,
    });
    await campo.click();
    await expect(campo).toHaveAttribute("aria-pressed", "true");

    // Cuando pulsa "Contenido" en Herramientas.
    await pulsarHerramienta("Contenido");

    // Entonces Contenido queda seleccionado al final de la pantalla, fuera del formulario.
    await verificarContenidoFueraDelFormulario(1);
    await expect(campo).toHaveAttribute("aria-pressed", "false");
});

test("CA07c - Agrega Contenido fuera del formulario con un botón de envío seleccionado", async ({ page }) => {
    // Dado que el estudiante tiene seleccionado un botón de envío del formulario.
    const { formulario, pulsarHerramienta, verificarContenidoFueraDelFormulario } =
        await prepararFormularioParaContenido(page);

    await pulsarHerramienta("Botón");

    const boton = formulario.getByRole("button", { name: /Botón · envía datos/ });
    await boton.click();
    await expect(boton).toHaveAttribute("aria-pressed", "true");

    // Cuando pulsa "Contenido" en Herramientas.
    await pulsarHerramienta("Contenido");

    // Entonces Contenido queda seleccionado al final de la pantalla, fuera del formulario.
    await verificarContenidoFueraDelFormulario(2);
    await expect(boton).toHaveAttribute("aria-pressed", "false");
});

test("CA15 - Muestra un aviso al pulsar un control sin pantalla seleccionada", async ({ page }) => {
    const herramientas = page.getByRole("complementary", {
        name: "Herramientas",
        exact: true,
    });
    const lienzo = page.getByRole("region", {
        name: "Lienzo de modelado",
        exact: true,
    });

    // Dado que hay una pantalla en el lienzo y el estudiante quita la selección.
    await herramientas.getByRole("button", { name: "Pantalla", exact: true }).click();

    const pantalla = lienzo.locator("[data-pantalla-id]");
    const pantallasSeleccionadas = lienzo.locator(".react-flow__node.selected");

    await expect(pantallasSeleccionadas).toHaveCount(1);

    const fondo = lienzo.locator(".react-flow__pane");
    const caja = await fondo.boundingBox();

    if (!caja) {
        throw new Error("No se pudo ubicar el fondo del lienzo.");
    }

    await fondo.click({
        position: { x: caja.width / 2, y: caja.height * 0.75 },
    });
    await expect(pantallasSeleccionadas).toHaveCount(0);

    // Cuando pulsa "Botón" en Herramientas.
    await herramientas.getByRole("button", { name: "Botón", exact: true }).click();

    // Entonces aparece el aviso y la pantalla sigue vacía y sin selección.
    await expect(
        page.getByText("Selecciona una pantalla para agregarle el componente, o arrástralo sobre ella.", {
            exact: true,
        }),
    ).toBeVisible();

    await expect(pantalla).toHaveCount(1);
    await expect(pantalla.locator(":scope > ul > li")).toHaveCount(0);
    await expect(pantalla.getByText("Arrastra componentes aquí", { exact: true })).toBeVisible();
    await expect(pantallasSeleccionadas).toHaveCount(0);
});
