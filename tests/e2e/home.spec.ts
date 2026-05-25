import { expect, test } from "@playwright/test";

test("renders the initial routine workspace", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "ScheduleMe" })).toBeVisible();
  await expect(page.getByRole("region", { name: "Entrada guiada" })).toBeVisible();
  await expect(page.getByLabel("Restricoes de bem-estar")).toBeVisible();
});

test("creates the minimum guided intake inputs", async ({ page }) => {
  await page.goto("/");
  const intake = page.getByRole("region", { name: "Entrada guiada" });

  await page.getByRole("button", { name: "Adicionar entrada" }).click();
  await expect(intake.getByRole("alert")).toContainText("Informe um nome.");

  await page.getByLabel("Nome").fill("Trabalho");
  await page.getByLabel("Inicio").fill("08:00");
  await page.getByLabel("Fim").fill("17:00");
  await page.getByRole("button", { name: "Adicionar entrada" }).click();

  await page.getByLabel("Tipo de entrada").getByText("Atividade flexivel").click();
  await page.getByLabel("Nome").fill("Treino");
  await page.getByLabel("Duracao em minutos").fill("50");
  await page.getByLabel("Frequencia semanal").fill("3");
  await page.getByRole("button", { name: "Adicionar entrada" }).click();

  await page.getByLabel("Tipo de entrada").getByText("Janela de disponibilidade").click();
  await page.getByLabel("Inicio").fill("18:00");
  await page.getByLabel("Fim").fill("22:00");
  await page.getByRole("button", { name: "Adicionar entrada" }).click();

  await expect(page.getByText("Entrada minima pronta para gerar uma sugestao.")).toBeVisible();
  const entries = page.getByLabel("Entradas da rotina");
  await expect(entries.getByText("Trabalho")).toBeVisible();
  await expect(entries.getByText("Treino")).toBeVisible();
  await expect(entries.getByText("Disponibilidade", { exact: true })).toBeVisible();
});
