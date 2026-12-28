import { existsSync } from 'node:fs';
import { glob } from 'node:fs/promises';
import { Config, generatePreview } from '../../core/index.js';
import { printHelp } from './printHelp.js';

const resolveExistingFileOrGlob = async (pathOrPattern: string) =>
  existsSync(pathOrPattern)
    ? [pathOrPattern]
    : await Array.fromAsync(glob(pathOrPattern));

const printResults = async (filePatterns: string[], config: Config) => {
  const iconFileNames = [];
  for (const filePattern of filePatterns) {
    iconFileNames.push(...(await resolveExistingFileOrGlob(filePattern)));
  }

  if (iconFileNames.length === 0) {
    console.error('⚠️ No files found. Please check your file pattern.');
    printHelp();
    return;
  }

  await generatePreview(iconFileNames, config);
};

export { printResults };
