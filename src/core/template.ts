import { basename, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { Theme } from './models/index.js';

const htmlEntities: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => htmlEntities[char]);

const toFileUrlWithEncodedQuotesAndParentheses = (fileName: string) =>
  pathToFileURL(resolve(fileName)).href.replace(
    /['()]/g,
    (char) => `%${char.charCodeAt(0).toString(16)}`
  );

export const createTheme = (
  theme: Theme,
  fileNames: string[],
  bigIcon = false
): string => {
  const iconsTemplate = fileNames.reduce((acc, fileName) => {
    const iconName = escapeHtml(basename(fileName, '.svg'));
    const iconUrl = escapeHtml(
      toFileUrlWithEncodedQuotesAndParentheses(fileName)
    );
    const bigIconPreview = `<span class="icon-preview" style="background-image: url('${iconUrl}')"></span><div class="divider"></div>`;

    return `${acc}
    <li class="${bigIcon ? 'with-big-icon' : ''}">
      <div class="icon ${bigIcon ? 'with-big-icon' : ''}">
        ${bigIcon ? bigIconPreview : ''}
        <span class="icon-preview-small" style="background-image: url('${iconUrl}')"></span>
        <span class="iconName">${iconName}</span>
      </div>
    </li>`;
  }, '');

  return `<div class="theme-container ${theme}"><h2>${titleCase(
    theme
  )} Theme</h2><ul>${iconsTemplate}</ul></div>`;
};

const titleCase = (value: string) =>
  value
    .replace(/([A-Z])/g, (match) => ` ${match}`)
    .replace(/^./, (match) => match.toUpperCase())
    .trim();
