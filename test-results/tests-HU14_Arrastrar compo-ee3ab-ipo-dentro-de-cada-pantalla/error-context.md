# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\HU14_Arrastrar componentes estandar\contenido-pantalla.spec.ts >> CA09b - Numera botones y párrafos por tipo dentro de cada pantalla
- Location: tests\HU14_Arrastrar componentes estandar\contenido-pantalla.spec.ts:53:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  getByRole('complementary', { name: 'Propiedades', exact: true }).locator('dl > div').filter({ hasText: 'Nombre técnico:' }).locator('dd')
Expected: "p1"
Received: "p3"
Timeout:  5000ms

Call log:
  - Expect "toHaveText" getByRole('complementary', { name: 'Propiedades', exact: true }).locator('dl > div').filter({ hasText: 'Nombre técnico:' }).locator('dd') with timeout 5000ms
  - waiting for getByRole('complementary', { name: 'Propiedades', exact: true }).locator('dl > div').filter({ hasText: 'Nombre técnico:' }).locator('dd')
    14 × locator resolved to <dd class="m-0 min-w-0 font-semi wrap-anywhere text-texto">p3</dd>
       - unexpected value "p3"

```

```yaml
- definition: p3
```

# Test source

```ts
  1   | import { expect, type Locator } from "@playwright/test";
  2   | import { test } from "./proyecto";
  3   | import { prepararFormulario, pulsarHerramienta } from "./preparar-lienzo";
  4   | 
  5   | async function verificarNombreYTexto(
  6   |     propiedades: Locator,
  7   |     nombreTecnico: string,
  8   |     textoVisible: string,
  9   | ) {
  10  |     const valorDe = (etiqueta: string) =>
  11  |         propiedades.locator("dl > div")
  12  |             .filter({ hasText: etiqueta })
  13  |             .locator("dd");
  14  | 
> 15  |     await expect(valorDe("Nombre técnico:")).toHaveText(nombreTecnico);
      |                                              ^ Error: expect(locator).toHaveText(expected) failed
  16  |     await expect(valorDe("Texto visible:")).toHaveText(textoVisible);
  17  | }
  18  | 
  19  | test("CA09a - Asigna nombres y textos por defecto a campos y formularios", async ({ page }) => {
  20  |     // Dado que el estudiante tiene una pantalla con un formulario y un campo.
  21  |     const { pantalla, formulario, pulsarHerramienta } = await prepararFormulario(page);
  22  |     const propiedades = page.getByRole("complementary", {
  23  |         name: "Propiedades",
  24  |         exact: true,
  25  |     });
  26  | 
  27  |     // Entonces el primer campo tiene el prefijo txt y el texto visible de su tipo.
  28  |     await verificarNombreYTexto(propiedades, "txt1", "Campo de texto");
  29  | 
  30  |     // Cuando agrega un campo de selección al mismo formulario.
  31  |     await pulsarHerramienta("Campo de selección");
  32  | 
  33  |     // Entonces el campo recibe el primer número libre de su propio prefijo.
  34  |     await verificarNombreYTexto(propiedades, "sel1", "Campo de selección");
  35  | 
  36  |     // Cuando selecciona el formulario.
  37  |     await formulario.getByRole("button", { name: "Formulario 1", exact: true }).click();
  38  | 
  39  |     // Entonces sus nombres técnico y visible incluyen el número del formulario.
  40  |     await verificarNombreYTexto(propiedades, "frm1", "Formulario 1");
  41  | 
  42  |     // Cuando agrega otro campo directamente a la misma pantalla.
  43  |     await pantalla.getByText("VC-01", { exact: true }).click();
  44  |     await pulsarHerramienta("Campo de texto");
  45  | 
  46  |     // Entonces la numeración del campo continúa aunque esté en otro formulario.
  47  |     await verificarNombreYTexto(propiedades, "txt2", "Campo de texto");
  48  | 
  49  |     await pantalla.getByRole("button", { name: "Formulario 2", exact: true }).click();
  50  |     await verificarNombreYTexto(propiedades, "frm2", "Formulario 2");
  51  | });
  52  | 
  53  | test("CA09b - Numera botones y párrafos por tipo dentro de cada pantalla", async ({ page }) => {
  54  |     // Dado que el estudiante tiene una pantalla seleccionada.
  55  |     const herramientas = page.getByRole("complementary", {
  56  |         name: "Herramientas",
  57  |         exact: true,
  58  |     });
  59  |     const propiedades = page.getByRole("complementary", {
  60  |         name: "Propiedades",
  61  |         exact: true,
  62  |     });
  63  |     await pulsarHerramienta(herramientas, "Pantalla");
  64  | 
  65  |     // Cuando agrega botones y párrafos intercalados.
  66  |     // Entonces cada tipo conserva su numeración y su texto visible.
  67  |     await pulsarHerramienta(herramientas, "Botón");
  68  |     await verificarNombreYTexto(propiedades, "btn1", "Botón");
  69  | 
  70  |     await pulsarHerramienta(herramientas, "Párrafo");
  71  |     await verificarNombreYTexto(propiedades, "p1", "Párrafo");
  72  | 
  73  |     await pulsarHerramienta(herramientas, "Botón");
  74  |     await verificarNombreYTexto(propiedades, "btn2", "Botón");
  75  | 
  76  |     await pulsarHerramienta(herramientas, "Párrafo");
  77  |     await verificarNombreYTexto(propiedades, "p2", "Párrafo");
  78  | 
  79  |     // Cuando agrega un botón en otra pantalla.
  80  |     await pulsarHerramienta(herramientas, "Pantalla");
  81  |     await pulsarHerramienta(herramientas, "Botón");
  82  | 
  83  |     // Entonces la numeración de botones vuelve a empezar en la segunda pantalla.
  84  |     const lienzo = page.getByRole("region", { name: "Lienzo de modelado", exact: true });
  85  |     await expect(lienzo.locator(".react-flow__node.selected")).toContainText("VC-02");
  86  |     await verificarNombreYTexto(propiedades, "btn1", "Botón");
  87  | 
  88  |     // Y la numeración de párrafos vuelve a empezar en la segunda pantalla.
  89  |     await pulsarHerramienta(herramientas, "Párrafo");
  90  |     await verificarNombreYTexto(propiedades, "p1", "Párrafo");
  91  | });
  92  | 
  93  | test("CA10 - Mantiene el orden de los controles y aumenta el alto de la pantalla", async ({ page }) => {
  94  |     const herramientas = page.getByRole("complementary", {
  95  |         name: "Herramientas",
  96  |         exact: true,
  97  |     });
  98  |     const lienzo = page.getByRole("region", {
  99  |         name: "Lienzo de modelado",
  100 |         exact: true,
  101 |     });
  102 |     // Dado que el estudiante tiene una pantalla vacía en el lienzo.
  103 |     await pulsarHerramienta(herramientas, "Pantalla");
  104 | 
  105 |     const pantalla = lienzo.locator("[data-pantalla-id]");
  106 |     await expect(pantalla.getByText("Arrastra componentes aquí", { exact: true }))
  107 |         .toBeVisible();
  108 | 
  109 |     const altoInicial = await pantalla.evaluate(
  110 |         (elemento) => elemento.getBoundingClientRect().height,
  111 |     );
  112 | 
  113 |     // Cuando agrega un botón, un campo de texto y un párrafo, en ese orden.
  114 |     await pulsarHerramienta(herramientas, "Botón");
  115 |     await pulsarHerramienta(herramientas, "Campo de texto");
```