import { pathToFileURL } from 'node:url';
import puppeteer, { Page } from 'puppeteer';

const disableScriptsForStaticPreview = (page: Page) =>
  page.setJavaScriptEnabled(false);

/**
 * Create a screenshot from an HTML file and save it as image.
 * @param filePath Path of an HTML file
 * @param fileName Name of the output image
 * @param noSandbox Disable sandbox mode
 */
export const createScreenshot = async (
  filePath: string,
  fileName: string,
  noSandbox = false
) => {
  try {
    const htmlFileUrl = pathToFileURL(filePath).href;
    const browser = await puppeteer.launch({
      headless: true,
      args: noSandbox ? ['--no-sandbox', '--disable-setuid-sandbox'] : [],
    });
    const page = await browser.newPage();
    await page.setViewport({ width: 3200, height: 3200, deviceScaleFactor: 0 });

    await disableScriptsForStaticPreview(page);
    await page.goto(htmlFileUrl);

    const themeReviewElement = await page.$('.theme-review');

    await themeReviewElement?.screenshot({
      path: `./${fileName}.png`,
      omitBackground: true,
    });

    await browser.close();
  } catch (error) {
    console.error(error);
    throw Error('Could not create screenshot for a preview');
  }
};
