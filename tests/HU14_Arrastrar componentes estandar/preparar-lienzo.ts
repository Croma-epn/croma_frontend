import { expect, type Locator, type Page } from "@playwright/test";

const urlFrontend = "http://localhost:3000";

const proyectoSimulado = {
    id: 900001,
    nombre: "Proyecto de prueba HU14",
};

export async function prepararLienzo(page: Page) {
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

    // Simulamos únicamente el detalle del proyecto que abre el lienzo.
    const headers = {
        "access-control-allow-origin": urlFrontend,
        "access-control-allow-credentials": "true",
        "access-control-allow-methods": "GET, OPTIONS",
        "access-control-allow-headers": "Authorization, Accept",
    };

    await page.route(`**/proyectos/${proyectoSimulado.id}/`, async (route) => {
        if (route.request().method() === "OPTIONS") {
            await route.fulfill({ status: 204, headers });
            return;
        }

        await route.fulfill({
            status: 200,
            headers,
            json: proyectoSimulado,
        });
    });

    await page.goto(`${urlFrontend}/proyecto/${proyectoSimulado.id}`);

    await expect(
        page.getByRole("region", { name: "Lienzo de modelado", exact: true }),
    ).toBeVisible();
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
