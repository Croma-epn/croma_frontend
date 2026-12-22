import { expect, type Page } from "@playwright/test";
import { test } from "./proyecto";
import { prepararFormulario } from "./preparar-lienzo";

test("CA02 - Agrega Botón y Párrafo por clic a la pantalla seleccionada", async ({ page }) => {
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

    // Cuando pulsa "Párrafo", se agrega al final y toma la selección.
    await herramientas.getByRole("button", { name: "Párrafo", exact: true }).click();

    await expect(filas).toHaveCount(2);
    const filaParrafo = filas.last().getByRole("button");
    await expect(filaParrafo.locator("svg")).toBeVisible();
    await expect(filaParrafo.locator("span")).toHaveText(["Párrafo", "Párrafo"]);
    await expect(filaParrafo).toHaveAttribute("aria-pressed", "true");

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
    await herramientas.getByRole("button", { name: "Párrafo", exact: true }).click();

    const pantalla = lienzo.locator("[data-pantalla-id]");
    const filas = pantalla.locator(":scope > ul > li");

    await expect(filas).toHaveCount(1);
    const parrafo = filas.first().getByRole("button");
    await expect(parrafo).toHaveText("PárrafoPárrafo");
    await expect(parrafo).toHaveAttribute("aria-pressed", "true");

    // Cuando pulsa "Botón" con la fila de Párrafo seleccionada.
    await herramientas.getByRole("button", { name: "Botón", exact: true }).click();

    // Entonces el botón queda al final de la pantalla y toma la selección.
    await expect(filas).toHaveCount(2);
    await expect(parrafo).toHaveAttribute("aria-pressed", "false");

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

async function prepararFormularioParaParrafo(page: Page) {
    const { formulario, filasPantalla, filasFormulario, pulsarHerramienta } = await prepararFormulario(page);

    async function verificarParrafoFueraDelFormulario(cantidadDentro: number) {
        await expect(filasPantalla).toHaveCount(2);
        await expect(filasPantalla.first()).toContainText("Formulario 1");
        await expect(filasFormulario).toHaveCount(cantidadDentro);

        const parrafo = filasPantalla.last().getByRole("button");
        await expect(parrafo.locator("span")).toHaveText(["Párrafo", "Párrafo"]);
        await expect(parrafo).toHaveAttribute("aria-pressed", "true");
    }

    return { formulario, pulsarHerramienta, verificarParrafoFueraDelFormulario };
}

test("CA07a - Agrega Párrafo fuera del formulario con el formulario seleccionado", async ({ page }) => {
    // Dado que el estudiante tiene seleccionado un formulario.
    const { formulario, pulsarHerramienta, verificarParrafoFueraDelFormulario } =
        await prepararFormularioParaParrafo(page);

    const titulo = formulario.getByRole("button", {
        name: "Formulario 1",
        exact: true,
    });
    await titulo.click();
    await expect(titulo).toHaveAttribute("aria-pressed", "true");

    // Cuando pulsa "Párrafo" en Herramientas.
    await pulsarHerramienta("Párrafo");

    // Entonces Párrafo queda seleccionado al final de la pantalla, fuera del formulario.
    await verificarParrafoFueraDelFormulario(1);
    await expect(titulo).toHaveAttribute("aria-pressed", "false");
});

test("CA07b - Agrega Párrafo fuera del formulario con un campo seleccionado", async ({ page }) => {
    // Dado que el estudiante tiene seleccionado un campo del formulario.
    const { formulario, pulsarHerramienta, verificarParrafoFueraDelFormulario } =
        await prepararFormularioParaParrafo(page);

    const campo = formulario.getByRole("button", {
        name: "Campo de texto Campo de texto",
        exact: true,
    });
    await campo.click();
    await expect(campo).toHaveAttribute("aria-pressed", "true");

    // Cuando pulsa "Párrafo" en Herramientas.
    await pulsarHerramienta("Párrafo");

    // Entonces Párrafo queda seleccionado al final de la pantalla, fuera del formulario.
    await verificarParrafoFueraDelFormulario(1);
    await expect(campo).toHaveAttribute("aria-pressed", "false");
});

test("CA07c - Agrega Párrafo fuera del formulario con un botón de envío seleccionado", async ({ page }) => {
    // Dado que el estudiante tiene seleccionado un botón de envío del formulario.
    const { formulario, pulsarHerramienta, verificarParrafoFueraDelFormulario } =
        await prepararFormularioParaParrafo(page);

    await pulsarHerramienta("Botón");

    const boton = formulario.getByRole("button", { name: /Botón · envía datos/ });
    await boton.click();
    await expect(boton).toHaveAttribute("aria-pressed", "true");

    // Cuando pulsa "Párrafo" en Herramientas.
    await pulsarHerramienta("Párrafo");

    // Entonces Párrafo queda seleccionado al final de la pantalla, fuera del formulario.
    await verificarParrafoFueraDelFormulario(2);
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
