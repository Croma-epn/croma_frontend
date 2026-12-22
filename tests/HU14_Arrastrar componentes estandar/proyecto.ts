import { expect, test as base, type Browser } from "@playwright/test";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { iniciarSesion } from "./preparar-lienzo";

async function crearProyecto(browser: Browser) {
    const page = await browser.newPage();
    try {
        await iniciarSesion(page);
        await page.getByRole("link", { name: "Crear proyecto", exact: true }).click();
        await page.getByRole("textbox", { name: "Nombre del proyecto", exact: true })
            .fill(`Proyecto HU14 ${Date.now()}`);
        await page.getByRole("button", { name: "Crear proyecto", exact: true }).click();
        await expect(page).toHaveURL(/\/proyecto\/\d+$/);
        return new URL(page.url()).pathname;
    } finally {
        await page.close();
    }
}

// Playwright limpia outputDir al comenzar cada ejecución. La creación exclusiva
// del archivo reserva el proyecto para un solo proceso, incluso con varios workers.
async function obtenerRutaProyecto(browser: Browser, directorio: string) {
    mkdirSync(directorio, { recursive: true });
    const archivo = join(directorio, ".hu14-proyecto");
    try {
        writeFileSync(archivo, "", { flag: "wx" });
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
        const leerRuta = () => readFileSync(archivo, "utf8");
        await expect.poll(leerRuta, { timeout: 30000 }).toMatch(/^\/proyecto\/\d+$/);
        return leerRuta();
    }

    const ruta = await crearProyecto(browser);
    writeFileSync(archivo, ruta);
    return ruta;
}

export const test = base.extend<object, { rutaProyecto: string }>({
    rutaProyecto: [async ({ browser }, usarRuta, workerInfo) => {
        await usarRuta(await obtenerRutaProyecto(browser, workerInfo.project.outputDir));
    }, { scope: "worker" }],
    page: async ({ page, rutaProyecto }, ejecutarPrueba) => {
        // Cada caso abre el proyecto vacío en su propio contexto de navegador.
        await iniciarSesion(page);
        await page.locator(`a[href="${rutaProyecto}"]`).click();
        const lienzo = page.getByRole("region", { name: "Lienzo de modelado", exact: true });
        await expect(lienzo).toBeVisible();
        await expect(lienzo.locator("[data-pantalla-id]")).toHaveCount(0);
        await ejecutarPrueba(page);
    },
});
