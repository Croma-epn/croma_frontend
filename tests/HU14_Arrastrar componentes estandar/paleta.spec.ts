import { expect, test } from "@playwright/test";
import { prepararLienzo } from "./preparar-lienzo";

test.beforeEach(async ({ page }) => {
    await prepararLienzo(page);
});

test("CA01 - Muestra la paleta de controles al cargar el lienzo", async ({ page }) => {
    const herramientas = page.getByRole("complementary", {
        name: "Herramientas",
        exact: true,
    });

    await expect(
        herramientas.getByText("Clic o arrastrar al lienzo", { exact: true }),
    ).toBeVisible();
    await expect(herramientas.getByText(/^controles$/i)).toBeVisible();

    const controles = [
        { nombre: "Campo de texto", descripcion: "Para escribir un dato" },
        { nombre: "Campo de selección", descripcion: "Desplegable, opciones o casillas" },
        { nombre: "Botón", descripcion: "Botón o enlace: dispara una acción" },
        { nombre: "Contenido", descripcion: "Título, párrafo, etiqueta, imagen o dato" },
    ];

    for (const { nombre, descripcion } of controles) {
        const boton = herramientas.getByRole("button", { name: nombre, exact: true });

        await expect(boton.getByText(nombre, { exact: true })).toBeVisible();
        await expect(boton.getByText(descripcion, { exact: true })).toBeVisible();
        await expect(boton.locator("svg")).toBeVisible();
    }
});
