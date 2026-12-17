import { expect, test } from "@playwright/test";

test.describe("demande de devis", () => {
  test("validation par étape, puis refus explicite tant que l'envoi n'est pas configuré", async ({ page }) => {
    await page.goto("/devis?offre=business");
    await expect(page.getByText("Offre consultée", { exact: false })).toContainText("KAIROSS Business");

    // Étape 1 : continuer sans rien remplir affiche les erreurs
    await page.getByRole("button", { name: "Continuer" }).click();
    await expect(page.getByText("Choisissez un type de projet.")).toBeVisible();
    await expect(page.getByText("Choisissez votre secteur d’activité.")).toBeVisible();
    // Focus sur le premier champ à corriger, dans l’ordre d’affichage
    await expect(page.getByRole("radio", { name: "Site vitrine" })).toBeFocused();

    await page.getByText("Site vitrine", { exact: true }).click();
    await page.getByLabel("Secteur d’activité").selectOption("Artisanat");
    await page.getByRole("button", { name: "Continuer" }).click();

    // Étape 2
    await expect(page.getByRole("heading", { name: /Le cadre/ })).toBeVisible();
    await page.getByText("1 000 à 2 000 €").click();
    await page.getByLabel("Délai souhaité").selectOption("Dans le mois");
    await page.getByLabel("Description du projet").fill("Court");
    await page.getByRole("button", { name: "Continuer" }).click();
    await expect(page.getByText(/20 caractères minimum/)).toBeVisible();
    await expect(page.getByLabel("Description du projet")).toBeFocused();
    await page.getByLabel("Description du projet").fill("Un site pour présenter notre atelier de menuiserie et recevoir des demandes.");
    await page.getByRole("button", { name: "Continuer" }).click();

    // Étape 3 : retour arrière conserve la saisie
    await page.getByRole("button", { name: "Étape précédente" }).click();
    await expect(page.getByLabel("Description du projet")).toHaveValue(/atelier de menuiserie/);
    await page.getByRole("button", { name: "Continuer" }).click();

    await page.getByLabel("Nom").fill("Camille Martin");
    await page.getByLabel("Entreprise").fill("Atelier Test");
    await page.getByLabel("Adresse e-mail").fill("camille@example.com");
    await page.waitForTimeout(3100); // délai anti-robots
    await page.getByRole("button", { name: "Envoyer ma demande" }).click();

    // Sans service d'envoi configuré : message d'erreur explicite, jamais de faux succès
    await expect(page.getByRole("status")).toContainText("n’est pas encore activé");
    await expect(page.getByText("a bien été envoyée")).toHaveCount(0);
    // La saisie est conservée
    await expect(page.getByLabel("Nom")).toHaveValue("Camille Martin");
  });

  test("le formulaire fonctionne au clavier", async ({ page, isMobile }) => {
    test.skip(isMobile, "clavier : bureau uniquement");
    await page.goto("/devis");
    const first = page.getByRole("radio", { name: "Site vitrine" });
    await first.focus();
    await page.keyboard.press("Space");
    await expect(first).toBeChecked();
  });
});

test.describe("contact", () => {
  test("erreurs accessibles puis refus explicite sans service configuré", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Envoyer le message" }).click();
    await expect(page.getByLabel("Nom")).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByLabel("Nom")).toBeFocused();
    await page.getByLabel("Nom").fill("Camille");
    await page.getByLabel("Adresse e-mail").fill("camille@example.com");
    await page.getByLabel("Votre message").fill("Bonjour, j’ai une question sur la maintenance.");
    await page.waitForTimeout(3100);
    await page.getByRole("button", { name: "Envoyer le message" }).click();
    await expect(page.getByRole("status")).toContainText("n’est pas encore activé");
  });
});
