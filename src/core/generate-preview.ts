import { writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { green, red } from '../cli/utils/index.js';
import { Config } from './models/index.js';
import { previewStyles } from './styles.js';
import { createTheme } from './template.js';
import { createScreenshot } from './utils/screenshot.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Generates a preview of dark and light theme of SVG icons.
 *
 * @param fileNames List of SVG file names
 */
export const generatePreview = async (fileNames: string[], config: Config) => {
  const darkTheme = createTheme(
    'dark',
    fileNames.filter((f) => !f.includes('_light')),
    config.bigIcon
  );
  const lightTheme = createTheme(
    'light',
    fileNames.filter(
      (f) =>
        !fileNames.some((otherFile) =>
          otherFile.includes(`${basename(f, '.svg')}_light.svg`)
        )
    ),
    config.bigIcon
  );
  const previewTemplate = `<!DOCTYPE html><head><style>${previewStyles}</style></head>
  <body><div class="theme-review">${darkTheme}${lightTheme}</div></body>
  `;

  const previewHtmlPath = join(__dirname, 'preview.html');
  writeFileSync(previewHtmlPath, previewTemplate);

  try {
    await createScreenshot(previewHtmlPath, 'preview', config.noSandbox);

    if (config.silent) return;
    if (config.debug) {
      console.log(previewTemplate);
    }

    console.log(
      '> SVG Icon Review:',
      green(`Successfully created preview image!`)
    );
  } catch (error) {
    throw Error(red(`Error while creating  preview image`));
  }
};
