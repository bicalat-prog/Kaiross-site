import { expect, test } from "@playwright/test";

const pages = [
  "/",
  "/services",
  "/services/sites-vitrines",
  "/services/e-commerce",
  "/services/refonte",
  "/services/referencement",
  "/services/maintenance",
  "/tarifs",
  "/realisations",
  "/agence",
  "/devis",
  "/contact",
  "/mentions-legales",
  "/confidentialite",
  "/cookies",
];

test.describe("pages", () => {
  for (const path of pages) {
    test(`${path} : chargement, titre unique, métadonnées, aucune erreur console`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page).toHaveTitle(/KAIROSS/);
      expect(await page.locator('meta[name="description"]').getAttribute("content")).toBeTruthy();
      expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toContain(path === "/" ? "" : path);
      expect(await page.locator("html").getAttribute("lang")).toBe("fr");
      expect(await page.locator('meta[property="og:image"]').getAttribute("content")).toMatch(/\/opengraph-image/);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });
  }

  test("image de partage Open Graph servie en PNG 1200 × 630", async ({ request }) => {
    const res = await request.get("/opengraph-image");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("image/png");
    const png = await res.body();
    expect(png.readUInt32BE(16)).toBe(1200);
    expect(png.readUInt32BE(20)).toBe(630);
  });

  for (const reducedMotion of ["reduce", "no-preference"] as const) {
    test(`titre de l'accueil : mots séparés (animations ${reducedMotion})`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion });
      await page.goto("/");
      const h1 = page.locator("h1");
      const expected = "Nous ne créons pas simplement des sites. Nous construisons votre avantage digital.";
      expect((await h1.innerText()).replace(/\s+/g, " ").trim()).toBe(expected);
      expect((await h1.textContent())?.replace(/\s+/g, " ").trim()).toBe(expected);
    });
  }

  test("page 404 personnalisée", async ({ page }) => {
    const res = await page.goto("/cette-page-n-existe-pas");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Mauvais moment");
  });

  test("aucun lien interne cassé", async ({ page, request }) => {
    const seen = new Set<string>();
    for (const path of pages) {
      await page.goto(path);
      const hrefs = await page.$$eval("a[href^='/']", (as) => as.map((a) => a.getAttribute("href")!.split("#")[0].split("?")[0]));
      hrefs.forEach((h) => seen.add(h || "/"));
    }
    for (const href of seen) {
      const res = await request.get(href);
      expect(res.status(), href).toBe(200);
    }
  });

  test("robots.txt bloque l'indexation par défaut et sitemap.xml liste les pages", async ({ request }) => {
    expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
    const sitemap = await (await request.get("/sitemap.xml")).text();
    for (const path of pages.filter((p) => p !== "/")) expect(sitemap).toContain(path);
  });

  test("en-têtes de sécurité", async ({ request }) => {
    const res = await request.get("/");
    const h = res.headers();
    expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(h["x-content-type-options"]).toBe("nosniff");
    expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(h["x-powered-by"]).toBeUndefined();
  });
});

test.describe("navigation", () => {
  test("le lien d'évitement mène au contenu", async ({ page, isMobile }) => {
    test.skip(isMobile, "clavier : bureau uniquement");
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Aller au contenu" });
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#contenu$/);
  });

  test("navigation principale (bureau)", async ({ page, isMobile }) => {
    test.skip(isMobile, "bureau uniquement");
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Navigation principale" });
    await nav.getByRole("link", { name: "Tarifs" }).click();
    await expect(page).toHaveURL(/\/tarifs$/);
    await expect(nav.getByRole("link", { name: "Tarifs" })).toHaveAttribute("aria-current", "page");
  });

  test("menu mobile : ouverture, Échap, navigation", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile uniquement");
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Ouvrir le menu" });
    await toggle.click();
    const dialog = page.getByRole("dialog", { name: "Menu" });
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(page.getByRole("button", { name: "Ouvrir le menu" })).toBeFocused();
    await page.getByRole("button", { name: "Ouvrir le menu" }).click();
    await dialog.getByRole("link", { name: /Réalisations/ }).click();
    await expect(page).toHaveURL(/\/realisations$/);
    await expect(dialog).toBeHidden();
  });

  test("menu mobile : passage en largeur bureau, le défilement est libéré", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile uniquement");
    await page.goto("/");
    await page.getByRole("button", { name: "Ouvrir le menu" }).click();
    await expect(page.getByRole("dialog", { name: "Menu" })).toBeVisible();
    expect(await page.evaluate(() => document.body.style.overflow)).toBe("hidden");
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect.poll(() => page.evaluate(() => document.body.style.overflow)).not.toBe("hidden");
    await expect(page.getByRole("dialog", { name: "Menu" })).toHaveCount(0);
  });

  test("le contenu reste visible si le JavaScript du site ne se charge pas", async ({ page }) => {
    await page.route("**/_next/static/chunks/**", (route) => route.abort());
    await page.goto("/");
    const section = page.locator("#expertise-title");
    await expect(section).toHaveCSS("opacity", "1", { timeout: 8000 });
  });

  test("FAQ : les réponses s'ouvrent", async ({ page }) => {
    await page.goto("/");
    const question = page.getByText("Comment fonctionne le paiement", { exact: false });
    await question.scrollIntoViewIfNeeded();
    await question.click();
    await expect(page.getByText("Rien n’est facturé avant votre accord écrit", { exact: false })).toBeVisible();
  });

  test("les projets de démonstration sont identifiés comme concepts", async ({ page }) => {
    await page.goto("/realisations");
    await expect(page.getByText("Concept", { exact: true })).toHaveCount(6);
    await expect(page.getByText("Les entreprises présentées ici sont fictives", { exact: false })).toBeVisible();
  });
});
