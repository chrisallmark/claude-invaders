import { expect, test } from "@playwright/test";

test("loads the game and starts play when Space is pressed", async ({
  page,
}) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle("Claude Invaders");

  const canvas = page.locator("canvas");
  await expect(canvas).toBeVisible();

  await expect
    .poll(() =>
      canvas.evaluate((element: HTMLCanvasElement) => {
        const context = element.getContext("2d");
        const title = context?.getImageData(
          0,
          (element.height * 40) / 256,
          element.width,
          (element.height * 14) / 256,
        );
        return title?.data.some((value, index) => index % 4 === 3 && value > 0);
      }),
    )
    .toBe(true);

  await page.keyboard.press("Space");

  await expect
    .poll(() =>
      canvas.evaluate((element: HTMLCanvasElement) => {
        const context = element.getContext("2d");
        // Look for the green player cannon near the bottom center.
        const pixels = context?.getImageData(
          element.width * 0.4,
          element.height * 0.9,
          element.width * 0.2,
          element.height * 0.1,
        ).data;
        return pixels?.some(
          (value, index) =>
            index % 4 === 0 &&
            value === 51 &&
            pixels[index + 1] === 255 &&
            pixels[index + 2] === 51 &&
            pixels[index + 3] === 255,
        );
      }),
    )
    .toBe(true);
});
