import { expect, test } from "@playwright/test";
import { iniciarSesion } from "./preparar-lienzo";
// Una sola suite permite compartir el proyecto entre los cuatro grupos de casos.
import "./paleta";
import "./agregar-con-clic";
import "./arrastre";
import "./contenido-pantalla";

let rutaProyecto: string;

test.beforeAll(async ({ browser }) => {
    const page = await browser.newPage();
    try {
        await iniciarSesion(page);
        await page.getByRole("link", { name: "Crear proyecto", exact: true }).click();
        await page.getByRole("textbox", { name: "Nombre del proyecto", exact: true })
            .fill(`Proyecto HU14 ${Date.now()}`);
        await page.getByRole("button", { name: "Crear proyecto", exact: true }).click();
        await expect(page).toHaveURL(/\/proyecto\/\d+$/);
        rutaProyecto = new URL(page.url()).pathname;
    } finally {
        await page.close();
    }
});

test.beforeEach(async ({ page }) => {
    // Las ediciones de HU14 quedan en memoria y se descartan al cerrar cada contexto.
    await iniciarSesion(page);
    await page.locator(`a[href="${rutaProyecto}"]`).click();
    const lienzo = page.getByRole("region", { name: "Lienzo de modelado", exact: true });
    await expect(lienzo).toBeVisible();
    await expect(lienzo.locator("[data-pantalla-id]")).toHaveCount(0);
});
