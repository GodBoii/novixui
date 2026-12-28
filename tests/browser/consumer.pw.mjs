import { test, expect } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";

for (const width of [390, 1280]) {
  test("preferences at " + width + "px", async ({ page }, testInfo) => {
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    const reference = await page.context().newPage();
    for (const target of [reference, page]) {
      await target.setViewportSize({ width, height: 800 });
      await target.goto(target === reference ? "http://127.0.0.1:4175/" : "/");
      await expect(
        target.getByRole("heading", { name: "Preferences" }),
      ).toBeVisible();
      await target.evaluate(() => document.fonts.ready.then(() => undefined));
    }
    const input = page.getByRole("textbox", { name: "Display name" });
    const theme = page.getByRole("switch", { name: "Dark mode" });
    const save = page.getByRole("button", { name: "Save", exact: true });
    const undo = page.getByRole("button", { name: "Undo" });
    await expect(input).toHaveValue("Alex");
    // A flex item computes inline-flex to flex. Check the rendered size too.
    await expect(save).toHaveCSS("display", "flex");
    await expect(save).toHaveCSS("height", "36px");
    await expect(undo).toBeDisabled();
    const surface = page.getByRole("main");
    const light = await surface.evaluate(
      (el) => getComputedStyle(el).backgroundColor,
    );

    for (const mode of ["light", "dark"]) {
      if (mode === "dark") {
        await reference.keyboard.press("Tab");
        await reference.keyboard.press("Tab");
        await reference.keyboard.press("Space");
        await expect(reference.getByRole("switch")).toBeChecked();
        await page.keyboard.press("Tab");
        await expect(input).toBeFocused();
        await page.keyboard.press("Tab");
        await expect(theme).toBeFocused();
        await page.keyboard.press("Space");
        await expect(theme).toBeChecked();
        await expect(surface).not.toHaveCSS("background-color", light);
      }
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(
        violations.map(({ id, nodes }) => [id, nodes.map((n) => n.target)]),
      ).toEqual([]);
      // Both frameworks must match the same reviewed component appearance.
      const name = mode + "-" + width + ".png";
      await reference.getByRole("main").screenshot({
        path: testInfo.snapshotPath(name),
        animations: "disabled",
        caret: "hide",
      });
      await expect(surface).toHaveScreenshot(name, {
        animations: "disabled",
        caret: "hide",
        threshold: 0.2,
        maxDiffPixelRatio: 0.003,
      });
    }
    await reference.close();
    await page.keyboard.press("Tab");
    await expect(save).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(undo).toBeEnabled();
    await undo.click();
    await expect(save).toBeVisible();
    expect(
      errors,
      testInfo.project.name + " runtime or hydration errors",
    ).toEqual([]);
  });
}
