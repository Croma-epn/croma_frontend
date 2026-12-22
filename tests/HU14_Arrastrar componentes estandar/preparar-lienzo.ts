import { expect, type Locator, type Page } from "@playwright/test";

const urlFrontend = "http://localhost:3000";

export async function iniciarSesion(page: Page) {
    const correo = process.env.CROMA_TEST_CORREO;
    const contrasena = process.env.CROMA_TEST_CONTRASENA;

    if (!correo || !contrasena) {
        throw new Error("Configura las credenciales de prueba.");
    }

    // El inicio de sesión sigue el flujo real de Croma.
    await page.goto(`${urlFrontend}/autenticacion/inicio-sesion`);
    await page.getByLabel("Correo electrónico", { exact: true }).fill(correo);
    await page.getByLabel("Contraseña", { exact: true }).fill(contrasena);
    await page.getByRole("button", { name: "Iniciar sesión", exact: true }).click();
    await page.waitForURL(`${urlFrontend}/proyectos`);

    await expect(page.getByRole("heading", { name: "Mis proyectos", exact: true })).toBeVisible();
}

export function pulsarHerramienta(herramientas: Locator, nombre: string) {
    return herramientas.getByRole("button", { name: nombre, exact: true }).click();
}

export async function prepararFormulario(page: Page) {
    const herramientas = page.getByRole("complementary", {
        name: "Herramientas",
        exact: true,
    });
    const lienzo = page.getByRole("region", {
        name: "Lienzo de modelado",
        exact: true,
    });
    await pulsarHerramienta(herramientas, "Pantalla");
    await pulsarHerramienta(herramientas, "Campo de texto");

    const pantalla = lienzo.locator("[data-pantalla-id]");
    const formulario = pantalla.locator("[data-formulario-id]");
    const filasPantalla = pantalla.locator(":scope > ul > li");
    const filasFormulario = formulario.locator(":scope > ul > li");

    await expect(filasPantalla).toHaveCount(1);
    await expect(filasFormulario).toHaveCount(1);

    return {
        herramientas,
        pantalla,
        formulario,
        filasPantalla,
        filasFormulario,
        pulsarHerramienta: (nombre: string) => pulsarHerramienta(herramientas, nombre),
    };
}
