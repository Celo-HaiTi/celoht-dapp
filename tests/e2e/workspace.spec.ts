import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    if (!localStorage.getItem("celoht.language")) {
      localStorage.setItem("celoht.language", "en");
    }
  });
});

test("homepage keeps its hero and service cards balanced across screen sizes", async ({ page }) => {
  await page.goto("/");
  const moduleCards = page.locator(".module-collection > a");
  await expect(moduleCards).toHaveCount(4);

  for (const [width, columns, heroDisplay] of [[390, 1, "flex"], [1024, 2, "grid"], [1440, 4, "flex"]] as const) {
    await page.setViewportSize({ width, height: 900 });
    const layout = await page.evaluate(() => ({
      columns: getComputedStyle(document.querySelector(".module-collection")!).gridTemplateColumns.split(" ").length,
      heroDisplay: getComputedStyle(document.querySelector(".cinematic-hero")!).display,
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: window.innerWidth,
    }));

    expect(layout.columns).toBe(columns);
    expect(layout.heroDisplay).toBe(heroDisplay);
    expect(layout.documentWidth).toBeLessThanOrEqual(layout.viewportWidth);
  }
});

test("five-language selector is present and persists across core routes", async ({ page }) => {
  await page.goto("/");
  const selector = page.locator(".header-language-switcher select");
  await expect(selector).toBeVisible();

  const editions = [
    ["ht", "Apèsi"],
    ["en", "Overview"],
    ["fr", "Vue d’ensemble"],
    ["es", "Resumen"],
    ["pt-BR", "Visão geral"],
  ] as const;

  for (const [language, overviewLabel] of editions) {
    await selector.selectOption(language);
    await expect(page.getByText(overviewLabel, { exact: true }).first()).toBeVisible();
    await page.goto("/wallet/");
    await expect(page.locator("html")).toHaveAttribute("lang", language);
    await page.goto("/reforestation/");
    await expect(page.locator("html")).toHaveAttribute("lang", language);
  }

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
});

test("dashboard hydrates without browser errors and retains wallet choices", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.goto("/dashboard/");
  await expect(page.getByRole("heading", { name: "Account overview" })).toBeVisible();
  await page.getByRole("button", { name: "Connect wallet" }).first().click();

  const walletDialog = page.getByRole("dialog");
  await expect(walletDialog).toBeVisible();
  await expect(walletDialog.getByRole("button", { name: /^WalletConnect/ })).toBeVisible();
  await expect(walletDialog.getByRole("button", { name: /^Valora/ })).toBeVisible();
  await expect(walletDialog.getByRole("button", { name: /^MiniPay/ })).toBeVisible();
  await expect(walletDialog.getByRole("button", { name: /^Browser wallet/ })).toBeVisible();
  expect(pageErrors).toEqual([]);
});

test("mobile navigation opens, dismisses with Escape, and follows a route", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const menuButton = page.locator('button[aria-controls="mobile-menu"]');
  await menuButton.click();
  await expect(menuButton).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(menuButton).toHaveAttribute("aria-expanded", "false");

  await menuButton.click();
  await page.locator("#mobile-menu").getByRole("link", { name: "Profile" }).click();
  await expect(page).toHaveURL(/\/profile\/$/);
  await expect(page.getByRole("heading", { name: "Profile", exact: true })).toBeVisible();
});

test("Academy keeps courses available under review and persists lesson assessment progress", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/learn/");
  await expect(page.locator(".course-card")).toHaveCount(60);
  await page.locator(".course-card").first().click();
  await expect(page.getByText(/under development and editorial and academic review/i)).toBeVisible();
  const pageNavigation = page.getByRole("navigation", { name: "Lesson page navigation" });
  await expect(pageNavigation.getByRole("button")).toHaveCount(5);
  await pageNavigation.getByRole("button").nth(1).click();
  await expect(page.getByText("Page 2 of 5")).toBeVisible();

  await page.getByRole("button", { name: "Bookmark lesson" }).click();
  await expect(page.getByRole("button", { name: "Remove lesson bookmark" })).toHaveAttribute("aria-pressed", "true");

  const correctOption = page.getByRole("radio").first();
  await correctOption.check();
  await page.getByRole("button", { name: "Check answer" }).first().click();
  await expect(page.getByText(/Correct\./).first()).toBeVisible();
  await pageNavigation.getByRole("button").nth(4).click();
  await page.getByRole("button", { name: "Mark page read" }).click();
  await page.reload();
  await expect(page.getByText(/under development and editorial and academic review/i)).toBeVisible();
  await expect(page.getByRole("radio").first()).toBeChecked();
  await expect(page.getByText(/Correct\./).first()).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Lesson page navigation" }).getByRole("button").nth(4)).toHaveClass(/is-read/);
  await expect(page.getByRole("button", { name: "Remove lesson bookmark" })).toHaveAttribute("aria-pressed", "true");

  const languageSelector = page.locator(".academy-language-selector select");
  await languageSelector.selectOption("fr");
  await expect(page.getByRole("navigation", { name: "Navigation entre les pages de la leçon" })).toBeVisible();
  await expect(page.getByText("Recherche terminée. En attente de révision académique.").first()).toBeVisible();
  await languageSelector.selectOption("en");

  const mobileWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(mobileWidth).toBeLessThanOrEqual(390);
  await page.setViewportSize({ width: 1440, height: 900 });
  const desktopWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(desktopWidth).toBeLessThanOrEqual(1440);
});

test("researched Trading Risk lesson renders its citation and keeps other locales separate", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/learn/trading-risk-management/");

  await expect(page.getByRole("heading", { name: "Risk, exposure, and the decision being made" })).toBeVisible();
  await expect(page.getByText("Frequent Intraday Trading: Understanding the Basics", { exact: true })).toBeVisible();
  await expect(page.locator('a[href="https://www.finra.org/investors/insights/frequent-intraday-trading"]').first()).toBeVisible();
  await page.getByRole("radio").first().check();
  await page.getByRole("button", { name: "Check answer" }).first().click();
  await expect(page.getByText("Correct.").first()).toBeVisible();

  const pageNavigation = page.getByRole("navigation", { name: "Lesson page navigation" });
  await pageNavigation.getByRole("button").nth(4).click();
  await expect(page.getByRole("heading", { name: "Synthesis, knowledge check, and professional practice" })).toBeVisible();
  await pageNavigation.getByRole("button").first().click();

  const languageSelector = page.locator(".academy-language-selector select");
  const localizedEditions = [
    ["ht", "Risk, ekspozisyon ak desizyon k ap fèt la", "Jesyon risk kòmanse lè nou nonmen desizyon an"],
    ["en", "Risk, exposure, and the decision being made", "Risk management begins by naming the decision"],
    ["es", "Riesgo, exposición y la decisión que se está tomando", "La gestión del riesgo comienza por nombrar la decisión"],
    ["fr", "Risque, exposition et décision étudiée", "La gestion du risque commence par nommer la décision"],
    ["pt-BR", "Risco, exposição e a decisão em análise", "A gestão de risco começa ao nomear a decisão"],
  ] as const;
  for (const [language, title, opening] of localizedEditions) {
    await languageSelector.selectOption(language);
    await expect(page.getByRole("heading", { name: title })).toBeVisible();
    await expect(page.getByText(opening)).toBeVisible();
  }
  await languageSelector.selectOption("ht");
  await expect(page.getByText("Ap tann revizyon akademik.").first()).toBeVisible();
  await expect(page.getByText(/Jesyon risk kòmanse lè nou nonmen desizyon an/).first()).toBeVisible();
  await expect(page.getByText("Risk management begins by naming the decision and the ways it can go wrong.", { exact: true })).toHaveCount(0);

  await languageSelector.selectOption("en");
  await page.getByRole("button", { name: /1\.2 risk: Mechanism, evidence, and key variables/ }).click();
  await expect(page.getByRole("heading", { name: "Account equity, collateral, and the maintenance threshold" })).toBeVisible();
  await expect(page.getByText("Research completed. Awaiting academic review.").first()).toBeVisible();
  await expect(page.getByText("Know What Triggers a Margin Call", { exact: true })).toBeVisible();
  const marginCallEditions = [
    ["ht", "Ekite kont lan, garanti ak limit antretyen", "Yon kont sou maj mete byen kliyan an ansanm"],
    ["en", "Account equity, collateral, and the maintenance threshold", "A margin account combines customer assets"],
    ["es", "Capital de la cuenta, garantía y umbral de mantenimiento", "Una cuenta de margen combina activos del cliente"],
    ["fr", "Capitaux du compte, garantie et seuil de maintien", "Un compte sur marge associe les actifs du client"],
    ["pt-BR", "Patrimônio da conta, garantia e margem de manutenção", "Uma conta de margem combina ativos do cliente"],
  ] as const;
  for (const [language, title, opening] of marginCallEditions) {
    await languageSelector.selectOption(language);
    await expect(page.getByRole("heading", { name: title })).toBeVisible();
    await expect(page.getByText(opening)).toBeVisible();
  }
  await languageSelector.selectOption("en");

  const mobileWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(mobileWidth).toBeLessThanOrEqual(390);
  await page.setViewportSize({ width: 1440, height: 900 });
  const desktopWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(desktopWidth).toBeLessThanOrEqual(1440);
});

test("Card Networks first four researched lessons render and translations remain marked incomplete", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/learn/payments-card-fundamentals/");
  await expect(page.getByRole("heading", { name: "Card payments as a multi-party system" })).toBeVisible();
  await expect(page.getByText("Regulation (EU) 2015/751 on interchange fees for card-based payment transactions", { exact: true })).toBeVisible();

  const lessonTitles = [
    "Card payments as a multi-party system",
    "Card credentials and the data they represent",
    "Authorization is a decision, not settlement",
    "Interchange, merchant pricing, and who pays whom",
  ];
  const lessonLabels = [/1\.1 cards:/i, /1\.2 cards:/i, /1\.3 cards:/i, /1\.4 cards:/i];
  for (let index = 0; index < lessonTitles.length; index += 1) {
    if (index > 0) {
      await page.getByRole("button", { name: lessonLabels[index] }).click();
    }
    await expect(page.getByRole("heading", { name: lessonTitles[index] })).toBeVisible();
    await expect(page.getByText("Research completed. Awaiting academic review.").first()).toBeVisible();
  }

  const languageSelector = page.locator(".academy-language-selector select");
  const incompleteEditions = [
    ["ht", "Vèsyon kou a nan lang sa a poko konplè epi li toujou anba revizyon."],
    ["es", "Esta edición en este idioma está incompleta y sigue en revisión."],
    ["fr", "Cette édition dans cette langue est incomplète et reste en cours de révision."],
    ["pt-BR", "Esta edição neste idioma está incompleta e permanece em revisão."],
  ] as const;
  for (const [language, notice] of incompleteEditions) {
    await languageSelector.selectOption(language);
    await expect(page.getByText(notice, { exact: false }).first()).toBeVisible();
  }
  await languageSelector.selectOption("en");

  const mobileWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(mobileWidth).toBeLessThanOrEqual(390);
  await page.setViewportSize({ width: 1440, height: 900 });
  const desktopWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(desktopWidth).toBeLessThanOrEqual(1440);
});

test("Virtual Card Operations exposes researched content beyond its first lesson", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/learn/payments-virtual-cards/");
  await expect(page.getByRole("heading", { name: "Virtual Card Operations" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "A virtual card is a credential, not a separate payment network" })).toBeVisible();
  await expect(page.getByText("Research completed. Awaiting academic review.").first()).toBeVisible();
  await expect(page.locator('a[href="https://docs.stripe.com/issuing/cards/virtual"]')).toBeVisible();
  await expect(page.getByText(/virtual card credential/).first()).toBeVisible();
  await expect(page.getByText(/This lesson focuses on/i)).toHaveCount(0);
  await expect(page.getByText(/Application prompt:/i)).toHaveCount(0);
  await expect(page.getByText(/Worked case: A learner assessing/i)).toHaveCount(0);
  await expect(page.getByRole("navigation", { name: "Lesson page navigation" }).getByRole("button")).toHaveCount(5);

  const languageSelector = page.locator(".academy-language-selector select");
  const englishPageTitle = "A virtual card is a credential, not a separate payment network";
  for (const language of ["ht", "es", "fr", "pt-BR"]) {
    await languageSelector.selectOption(language);
    await expect(page.locator(".lesson-page-title")).not.toHaveText(englishPageTitle);
    await expect(page.locator(".lesson-prose p").first()).toBeVisible();
    await expect(page.locator(".lesson-page-navigation button")).toHaveCount(5);
    await expect(page.getByText(/This lesson does not yet have lesson-specific researched content/i)).toHaveCount(0);
    await expect(page.getByText(/Application prompt:/i)).toHaveCount(0);
  }

  await languageSelector.selectOption("en");
  await page.getByRole("button", { name: /^2\s1\.2 virtual cards:/i }).click();
  await expect(page.locator(".lesson-page-title")).toHaveText("Set the protocol boundary");
  await expect(page.getByText(/A virtual card is a digitally represented card credential/i).first()).toBeVisible();
  await expect(page.getByText(/This lesson does not yet have lesson-specific researched content/i)).toHaveCount(0);
  await expect(page.getByRole("navigation", { name: "Lesson page navigation" }).getByRole("button")).toHaveCount(5);

  const mobileWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(mobileWidth).toBeLessThanOrEqual(390);
  await page.setViewportSize({ width: 1440, height: 900 });
  const desktopWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(desktopWidth).toBeLessThanOrEqual(1440);
});

test("generated catalog lessons remain readable when switching across all five languages", async ({ page }) => {
  await page.goto("/learn/crypto-altcoins/");
  const languageSelector = page.locator(".academy-language-selector select");

  for (const language of ["ht", "en", "es", "fr", "pt-BR"]) {
    await languageSelector.selectOption(language);
    await expect(page.locator(".lesson-page-title")).toBeVisible();
    await expect(page.locator(".lesson-prose p").first()).toBeVisible();
    await expect(page.locator(".lesson-page-navigation button")).toHaveCount(5);
    await expect(page.getByRole("heading", { name: /[1-5]\.1/ })).toBeVisible();
    if (language !== "en") {
      await expect(page.getByRole("status").filter({
        hasText: /Kontni edikatif bouyon|material educativo preliminar|contenu pédagogique provisoire|material didático preliminar/i,
      }).first()).toBeVisible();
    }
  }
});

test("Household Budget Design shows complete English lesson drafts", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/learn/financial-literacy-household-budget-design/");
  await expect(page.getByRole("heading", { name: "Household Budget Design" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "A household budget is a decision plan, not a judgment" })).toBeVisible();
  await expect(page.getByText("Research completed. Awaiting academic review.").first()).toBeVisible();
  await expect(page.locator('a[href="https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/"]')).toBeVisible();

  const englishPageTitle = "A household budget is a decision plan, not a judgment";
  const languageSelector = page.locator(".academy-language-selector select");
  for (const language of ["ht", "en", "es", "fr", "pt-BR"]) {
    await languageSelector.selectOption(language);
    await expect(page.locator(".lesson-page-title")).toBeVisible();
    await expect(page.locator(".lesson-prose p").first()).toBeVisible();
    await expect(page.locator(".lesson-page-navigation button")).toHaveCount(5);
    await expect(page.getByText(/This lesson explains a practical idea in clear language|Application prompt:/i)).toHaveCount(0);
    if (language !== "en") {
      await expect(page.locator(".lesson-page-title")).not.toHaveText(englishPageTitle);
    }
  }

  const classificationTitles = {
    ht: "Konstwi yon sistèm klasifikasyon dapre objektif li",
    en: "Design a classification system around its purpose",
    es: "Diseñar un sistema de clasificación según su propósito",
    fr: "Concevoir un système de classement en fonction de son objectif",
    "pt-BR": "Elabore um sistema de classificação de acordo com sua finalidade",
  };
  await page.getByRole("button", { name: "03 Expense classification" }).click();
  await page.getByRole("button", { name: /^12\s3\.2/ }).click();
  for (const [language, title] of Object.entries(classificationTitles)) {
    await languageSelector.selectOption(language);
    await expect(page.locator(".lesson-page-title")).toHaveText(title);
    await expect(page.locator(".lesson-prose p").first()).toBeVisible();
  }

  await languageSelector.selectOption("en");
  await page.getByRole("button", { name: /^14\s/ }).click();
  await expect(page.locator(".lesson-page-title")).toHaveText("Read the case and set the limits of the exercise");
  await expect(page.getByText("Case B: source records for one week")).toBeVisible();
  await page.getByRole("button", { name: /^15\s/ }).click();
  await expect(page.locator(".lesson-page-title")).toHaveText("Read the assessment case and identify what is known");
  await expect(page.getByText("What is the correct split of the $74 itemized grocery receipt?")).toBeVisible();
  await page.getByRole("button", { name: "04 Priorities and allocation" }).click();
  await page.getByRole("button", { name: /^16\s/ }).click();
  await expect(page.locator(".lesson-page-title")).toHaveText("Define priorities, resources, and the decision period");
  await expect(page.getByText("What is the best first step before evaluating the fictional allocation?")).toBeVisible();
  await page.getByRole("button", { name: /^17\s/ }).click();
  await expect(page.locator(".lesson-page-title")).toHaveText("Understand the logic of a household allocation decision");
  await expect(page.getByText("What best describes a household priority?")).toBeVisible();
  await page.getByRole("button", { name: /^18\s/ }).click();
  await expect(page.locator(".lesson-page-title")).toHaveText("Establish the case and confirm the planning assumptions");
  await expect(page.getByText("What is the total planned allocation in the baseline?")).toBeVisible();
  await page.getByRole("button", { name: /^19\s/ }).click();
  await expect(page.locator(".lesson-page-title")).toHaveText("Set the exercise objective and record the case");
  await expect(page.getByText("Case F: monthly resources and proposed uses")).toBeVisible();
  await page.getByRole("button", { name: /^20\s/ }).click();
  await expect(page.locator(".lesson-page-title")).toHaveText("Read the assessment case and define its boundaries");
  await expect(page.getByText("Case G: assessment inputs")).toBeVisible();
  await page.getByRole("button", { name: "05 Savings and emergency reserves" }).click();
  await page.getByRole("button", { name: /^21\s/ }).click();
  await expect(page.locator(".lesson-page-title")).toHaveText("Define savings, goals, and reserves");
  await expect(page.getByText("Savings-related terms")).toBeVisible();
  await page.getByRole("button", { name: /^22\s/ }).click();
  await expect(page.locator(".lesson-page-title")).toHaveText("Use purpose, evidence, and timing to design a savings plan");
  await expect(page.getByText("Purpose-first plan design")).toBeVisible();
  await page.getByRole("button", { name: /^23\s/ }).click();
  await expect(page.locator(".lesson-page-title")).toHaveText("Set up the two-goal case and record the evidence");
  await expect(page.getByText("Case K: goals and starting information")).toBeVisible();
  await page.getByRole("button", { name: /^24\s/ }).click();
  await expect(page.locator(".lesson-page-title")).toHaveText("Define the fictional goal and separate available funds");
  await expect(page.getByText("Initial fictional balance")).toBeVisible();
  await page.getByRole("button", { name: /^25\s/ }).click();
  await expect(page.locator(".lesson-page-title")).toHaveText("Read a goal ledger without double-counting money");
  await expect(page.getByText("Fictional ledger check")).toBeVisible();
  await page.getByRole("button", { name: "06 Debt and repayment capacity" }).click();
  await page.getByRole("button", { name: /^26\s/ }).click();
  await expect(page.locator(".lesson-page-title")).toHaveText("Define debt as an obligation with terms and evidence");
  await expect(page.getByText("Servicer", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: /^27\s/ }).click();
  await expect(page.locator(".lesson-page-title")).toHaveText("Separate debt priority from the debt balance");
  await expect(page.getByText("A debt balance describes an amount reported under account terms.", { exact: false })).toBeVisible();
  await expect(page.getByText("This lesson does not yet have lesson-specific researched content.", { exact: false })).toHaveCount(0);

  await page.getByRole("button", { name: /^10\sTools and worksheet practice/ }).click();
  await page.getByRole("button", { name: /^46\s/ }).click();
  await expect(page.locator(".lesson-page-title")).toHaveText("Start with the question, not the worksheet");
  await expect(page.getByText("A financial tool is useful when it answers a clearly stated question.", { exact: false })).toBeVisible();
  await expect(page.getByText("This lesson does not yet have lesson-specific researched content.", { exact: false })).toHaveCount(0);

  await page.getByRole("button", { name: /^11\sCase studies and analysis/ }).click();
  await page.getByRole("button", { name: /^51\s/ }).click();
  await expect(page.locator(".lesson-page-title")).toHaveText("Define the case question and boundaries");
  await expect(page.getByText("A case study is easier to analyze when it begins with one focused question.", { exact: false })).toBeVisible();
  await expect(page.getByText("This lesson does not yet have lesson-specific researched content.", { exact: false })).toHaveCount(0);

  await page.getByRole("button", { name: /^12\sFinal examination and project/ }).click();
  await page.getByRole("button", { name: /^56\s/ }).click();
  await expect(page.locator(".lesson-page-title")).toBeVisible();
  await expect(page.locator(".lesson-prose p").first()).toBeVisible();
  await expect(page.getByText("This lesson does not yet have lesson-specific researched content.", { exact: false })).toHaveCount(0);
  await expect(page.getByRole("radio").first()).toBeVisible();
  await page.getByRole("button", { name: /^57\s/ }).click();
  await expect(page.locator(".lesson-page-title")).toHaveText("Use a person-centered decision framework");
  await expect(page.getByText("A calculation can identify a difference between listed resources", { exact: false })).toBeVisible();
  await expect(page.getByText("What can a budget calculation establish by itself?")).toBeVisible();
  await page.getByRole("button", { name: /^58\s/ }).click();
  await expect(page.locator(".lesson-page-title")).toHaveText("Frame the case and classify its inputs");
  await expect(page.getByText("This worked application uses a fictional household", { exact: false })).toBeVisible();
  await page.getByRole("button", { name: /^59\s/ }).click();
  await expect(page.locator(".lesson-page-title")).toHaveText("Practical project: define the question and submission");
  await page.getByRole("button", { name: /^60\s/ }).click();
  await expect(page.locator(".lesson-page-title")).toHaveText("Knowledge check: interpret the course's central model");

  const mobileWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(mobileWidth).toBeLessThanOrEqual(390);
  await page.setViewportSize({ width: 1440, height: 900 });
  const desktopWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(desktopWidth).toBeLessThanOrEqual(1440);
});

test("Household Budget Design principles lesson switches to each authored language edition", async ({ page }) => {
  await page.goto("/learn/financial-literacy-household-budget-design/");
  await page.getByRole("button", { name: /^2\s/ }).click();

  const expectedTitles = {
    ht: "Bidjè se yon modèl desizyon ki gen limit",
    en: "A budget is a constrained decision model",
    es: "Un presupuesto es un modelo de decisión con restricciones",
    fr: "Un budget est un modèle de décision sous contraintes",
    "pt-BR": "Orçamento é um modelo de decisão com restrições",
  };
  const languageSelector = page.locator(".academy-language-selector select");
  for (const [language, title] of Object.entries(expectedTitles)) {
    await languageSelector.selectOption(language);
    await expect(page.locator(".lesson-page-title")).toHaveText(title);
    await expect(page.locator(".lesson-prose p").first()).toBeVisible();
  }
});

test("Household Budget Design worked application has authored Haitian Creole and Spanish editions", async ({ page }) => {
  await page.goto("/learn/financial-literacy-household-budget-design/");
  await page.getByRole("button", { name: /^3\s/ }).click();

  const languageSelector = page.locator(".academy-language-selector select");
  await languageSelector.selectOption("ht");
  await expect(page.locator(".lesson-page-title")).toHaveText("Defini ka a epi ranmase enfòmasyon ki itil");
  await expect(page.locator(".lesson-prose p").first()).toContainText("Egzanp sa a sèvi ak yon kay imajinè");
  await expect(page.getByText("This worked application uses a fictional household", { exact: false })).toHaveCount(0);

  await languageSelector.selectOption("es");
  await expect(page.locator(".lesson-page-title")).toHaveText("Definir el caso y reunir datos útiles");
  await expect(page.locator(".lesson-prose p").first()).toContainText("Este caso práctico utiliza un hogar ficticio");
  await expect(page.getByText("Egzanp sa a sèvi ak yon kay imajinè", { exact: false })).toHaveCount(0);
});

test("Academy keeps one identity and filters the unified catalog across languages and layouts", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/education/");
  await expect(page).toHaveURL(/\/learn\/$/);
  await page.goto("/education/courses/");
  await expect(page).toHaveURL(/\/learn\/$/);
  await page.goto("/learn/");

  await expect(page.getByRole("heading", { name: "Build knowledge. Master your future." })).toBeVisible();
  await expect(page.getByText("CeloHT Academy", { exact: true })).toHaveCount(1);
  await expect(page.locator(".course-card")).toHaveCount(60);

  await page.getByRole("button", { name: /Markets and Trading/ }).click();
  const tradingCards = page.locator(".course-card");
  await expect(tradingCards).not.toHaveCount(60);
  await expect(tradingCards.first()).toBeVisible();

  await page.getByLabel("Difficulty").selectOption("advanced");
  const levels = await tradingCards.locator(".course-level").allTextContents();
  expect(levels.length).toBeGreaterThan(0);
  expect(levels.every((level) => level === "Advanced")).toBe(true);

  await page.getByLabel("Difficulty").selectOption("all");
  await page.getByRole("button", { name: "All categories" }).click();
  await page.getByRole("searchbox").fill("Bitcoin");
  const searchResults = page.locator(".course-card");
  expect(await searchResults.count()).toBeGreaterThan(0);
  expect(await searchResults.count()).toBeLessThan(60);

  await page.getByRole("searchbox").clear();
  await page.locator(".academy-language-selector select").selectOption("fr");
  await expect(page.getByRole("heading", { name: "Développez vos connaissances. Maîtrisez votre avenir." })).toBeVisible();
  await expect(page.getByText(/Cette édition dans cette langue est incomplète/i).first()).toBeVisible();

  await page.setViewportSize({ width: 390, height: 844 });
  const mobileWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(mobileWidth).toBeLessThanOrEqual(390);
  await page.setViewportSize({ width: 1440, height: 900 });
  const desktopWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(desktopWidth).toBeLessThanOrEqual(1440);
});

test("injected wallet connects and disconnects without signing a transaction", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.addInitScript(() => {
    const accounts = ["0x1111111111111111111111111111111111111111"];
    const listeners = new Map<string, Set<(value: unknown) => void>>();
    const provider = {
      isMetaMask: true,
      async request({ method }: { method: string }) {
        if (method === "eth_accounts") return [];
        if (method === "eth_requestAccounts") return accounts;
        if (method === "eth_chainId") return "0xaa044c";
        if (method === "net_version") return "11142220";
        throw new Error(`Test provider does not implement ${method}`);
      },
      on(event: string, listener: (value: unknown) => void) {
        const eventListeners = listeners.get(event) ?? new Set();
        eventListeners.add(listener);
        listeners.set(event, eventListeners);
      },
      removeListener(event: string, listener: (value: unknown) => void) {
        listeners.get(event)?.delete(listener);
      },
    };
    Object.defineProperty(window, "ethereum", { configurable: true, value: provider });
  });

  await page.goto("/");
  await page.getByRole("button", { name: "Connect wallet" }).first().click();
  const walletDialog = page.getByRole("dialog");
  await expect(walletDialog).toBeVisible();
  await walletDialog.getByRole("button", { name: /^Browser wallet/ }).click();
  await expect(page.getByRole("button", { name: "Open wallet details" })).toBeVisible();
  await page.getByRole("button", { name: "Disconnect wallet" }).click();
  await expect(page.getByRole("button", { name: "Connect wallet" }).first()).toBeVisible();
  expect(pageErrors).toEqual([]);
});