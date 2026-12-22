import { expect, type Locator } from "@playwright/test";
import { test } from "./proyecto";
import { prepararFormulario, pulsarHerramienta } from "./preparar-lienzo";

async function verificarNombreYTexto(
    propiedades: Locator,
    nombreTecnico: string,
    textoVisible: string,
) {
    const valorDe = (etiqueta: string) =>
        propiedades.locator("dl > div")
            .filter({ hasText: etiqueta })
            .locator("dd");

    await expect(valorDe("Nombre técnico:")).toHaveText(nombreTecnico);
    await expect(valorDe("Texto visible:")).toHaveText(textoVisible);
}

test("CA09a - Asigna nombres y textos por defecto a campos y formularios", async ({ page }) => {
    // Dado que el estudiante tiene una pantalla con un formulario y un campo.
    const { pantalla, formulario, pulsarHerramienta } = await prepararFormulario(page);
    const propiedades = page.getByRole("complementary", {
        name: "Propiedades",
        exact: true,
    });

    // Entonces el primer campo tiene el prefijo txt y el texto visible de su tipo.
    await verificarNombreYTexto(propiedades, "txt1", "Campo de texto");

    // Cuando agrega un campo de selección al mismo formulario.
    await pulsarHerramienta("Campo de selección");

    // Entonces el campo recibe el primer número libre de su propio prefijo.
    await verificarNombreYTexto(propiedades, "sel1", "Campo de selección");

    // Cuando selecciona el formulario.
    await formulario.getByRole("button", { name: "Formulario 1", exact: true }).click();

    // Entonces sus nombres técnico y visible incluyen el número del formulario.
    await verificarNombreYTexto(propiedades, "frm1", "Formulario 1");

    // Cuando agrega otro campo directamente a la misma pantalla.
    await pantalla.getByText("VC-01", { exact: true }).click();
    await pulsarHerramienta("Campo de texto");

    // Entonces la numeración del campo continúa aunque esté en otro formulario.
    await verificarNombreYTexto(propiedades, "txt2", "Campo de texto");

    await pantalla.getByRole("button", { name: "Formulario 2", exact: true }).click();
    await verificarNombreYTexto(propiedades, "frm2", "Formulario 2");
});

test("CA09b - Numera botones y párrafos por tipo dentro de cada pantalla", async ({ page }) => {
    // Dado que el estudiante tiene una pantalla seleccionada.
    const herramientas = page.getByRole("complementary", {
        name: "Herramientas",
        exact: true,
    });
    const propiedades = page.getByRole("complementary", {
        name: "Propiedades",
        exact: true,
    });
    await pulsarHerramienta(herramientas, "Pantalla");

    // Cuando agrega botones y párrafos intercalados.
    // Entonces cada tipo conserva su numeración y su texto visible.
    await pulsarHerramienta(herramientas, "Botón");
    await verificarNombreYTexto(propiedades, "btn1", "Botón");

    await pulsarHerramienta(herramientas, "Párrafo");
    await verificarNombreYTexto(propiedades, "p1", "Párrafo");

    await pulsarHerramienta(herramientas, "Botón");
    await verificarNombreYTexto(propiedades, "btn2", "Botón");

    await pulsarHerramienta(herramientas, "Párrafo");
    await verificarNombreYTexto(propiedades, "p2", "Párrafo");

    // Cuando agrega un botón en otra pantalla.
    await pulsarHerramienta(herramientas, "Pantalla");
    await pulsarHerramienta(herramientas, "Botón");

    // Entonces la numeración de botones vuelve a empezar en la segunda pantalla.
    const lienzo = page.getByRole("region", { name: "Lienzo de modelado", exact: true });
    await expect(lienzo.locator(".react-flow__node.selected")).toContainText("VC-02");
    await verificarNombreYTexto(propiedades, "btn1", "Botón");

    // Y la numeración de párrafos vuelve a empezar en la segunda pantalla.
    await pulsarHerramienta(herramientas, "Párrafo");
    await verificarNombreYTexto(propiedades, "p1", "Párrafo");
});

test("CA10 - Mantiene el orden de los controles y aumenta el alto de la pantalla", async ({ page }) => {
    const herramientas = page.getByRole("complementary", {
        name: "Herramientas",
        exact: true,
    });
    const lienzo = page.getByRole("region", {
        name: "Lienzo de modelado",
        exact: true,
    });
    // Dado que el estudiante tiene una pantalla vacía en el lienzo.
    await pulsarHerramienta(herramientas, "Pantalla");

    const pantalla = lienzo.locator("[data-pantalla-id]");
    await expect(pantalla.getByText("Arrastra componentes aquí", { exact: true }))
        .toBeVisible();

    const altoInicial = await pantalla.evaluate(
        (elemento) => elemento.getBoundingClientRect().height,
    );

    // Cuando agrega un botón, un campo de texto y un párrafo, en ese orden.
    await pulsarHerramienta(herramientas, "Botón");
    await pulsarHerramienta(herramientas, "Campo de texto");
    await pulsarHerramienta(herramientas, "Párrafo");

    // Entonces la pantalla muestra las tres filas en el orden de inserción.
    const filas = pantalla.locator(":scope > ul > li");
    await expect(filas).toHaveCount(3);
    await expect(filas.nth(0)).toContainText("Botón · navega");
    await expect(filas.nth(1)).toContainText("Formulario 1");
    await expect(filas.nth(2)).toContainText("Párrafo");

    // Y las filas quedan una debajo de otra, dentro de una pantalla más alta.
    await expect.poll(() => pantalla.evaluate((elemento, altoOriginal) => {
        const tarjeta = elemento.getBoundingClientRect();
        const [boton, formulario, parrafo] = Array.from(
            elemento.querySelectorAll(":scope > ul > li"),
            (fila) => fila.getBoundingClientRect(),
        );

        return {
            aumentoDeAlto: tarjeta.height > altoOriginal,
            ordenVertical: boton.bottom <= formulario.top && formulario.bottom <= parrafo.top,
            ultimaFilaDentro: parrafo.bottom <= tarjeta.bottom,
        };
    }, altoInicial)).toEqual({
        aumentoDeAlto: true,
        ordenVertical: true,
        ultimaFilaDentro: true,
    });

});

test("CA11 - Muestra el mensaje por defecto en una pantalla nueva", async ({ page }) => {
    // Dado que el estudiante se encuentra en el lienzo.
    const herramientas = page.getByRole("complementary", {
        name: "Herramientas",
        exact: true,
    });
    const lienzo = page.getByRole("region", {
        name: "Lienzo de modelado",
        exact: true,
    });

    // Cuando agrega una pantalla nueva.
    await herramientas.getByRole("button", { name: "Pantalla", exact: true }).click();

    // Entonces la tarjeta muestra el mensaje por defecto.
    const pantalla = lienzo.locator("[data-pantalla-id]");
    const mensaje = pantalla.getByText("Arrastra componentes aquí", { exact: true });

    await expect(mensaje).toBeVisible();
    await expect(mensaje).toHaveClass(/\btext-texto-secundario\b/);
});

async function verificarFormularioAutomatico(pantalla: Locator, nombreCampo: string) {
    const filasPantalla = pantalla.locator(":scope > ul > li");
    await expect(filasPantalla).toHaveCount(1);

    const formulario = filasPantalla.first();
    await expect(formulario).toHaveAttribute("data-formulario-id", /.+/);
    await expect(
        formulario.getByRole("button", { name: "Formulario 1", exact: true }),
    ).toBeVisible();

    const filasFormulario = formulario.locator(":scope > ul > li");
    await expect(filasFormulario).toHaveCount(1);

    const campo = filasFormulario.first().getByRole("button");
    await expect(campo.locator("span").first()).toHaveText(nombreCampo);
    await expect(campo).toHaveAttribute("aria-pressed", "true");

    // El campo empieza más a la derecha que la cabecera del formulario.
    await expect.poll(() => formulario.evaluate((elemento) => {
        const titulo = elemento.querySelector(":scope > button");
        const fila = elemento.querySelector(":scope > ul > li > button");

        return Boolean(titulo && fila &&
            fila.getBoundingClientRect().left > titulo.getBoundingClientRect().left);
    })).toBe(true);
}

test("CA12a - Crea un formulario al agregar Campo de texto directamente a la pantalla", async ({ page }) => {
    // Dado que el estudiante tiene seleccionada una pantalla vacía.
    const herramientas = page.getByRole("complementary", {
        name: "Herramientas",
        exact: true,
    });
    await herramientas.getByRole("button", { name: "Pantalla", exact: true }).click();

    const pantalla = page.locator(".react-flow__node.selected [data-pantalla-id]");
    await expect(pantalla.getByText("Arrastra componentes aquí", { exact: true }))
        .toBeVisible();

    // Cuando agrega "Campo de texto" directamente a la pantalla.
    await herramientas.getByRole("button", { name: "Campo de texto", exact: true }).click();

    // Entonces aparece "Formulario 1" con el campo sangrado y seleccionado.
    await verificarFormularioAutomatico(pantalla, "Campo de texto");
});

test("CA12b - Crea un formulario al agregar Campo de selección directamente a la pantalla", async ({ page }) => {
    // Dado que el estudiante tiene seleccionada una pantalla vacía.
    const herramientas = page.getByRole("complementary", {
        name: "Herramientas",
        exact: true,
    });
    await herramientas.getByRole("button", { name: "Pantalla", exact: true }).click();

    const pantalla = page.locator(".react-flow__node.selected [data-pantalla-id]");
    await expect(pantalla.getByText("Arrastra componentes aquí", { exact: true }))
        .toBeVisible();

    // Cuando agrega "Campo de selección" directamente a la pantalla.
    await herramientas.getByRole("button", { name: "Campo de selección", exact: true }).click();

    // Entonces aparece "Formulario 1" con el campo sangrado y seleccionado.
    await verificarFormularioAutomatico(pantalla, "Campo de selección");
});
