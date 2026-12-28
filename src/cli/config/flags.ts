import { ParseArgsConfig } from 'node:util';

const options = {
  version: { type: 'boolean', short: 'v' },
  help: { type: 'boolean', short: 'h' },
  debug: { type: 'boolean', short: 'd' },
  silent: { type: 'boolean', short: 's' },
  bigIcon: { type: 'boolean', short: 'b' },
  noSandbox: { type: 'boolean', short: 'n' },
} satisfies ParseArgsConfig['options'];

export { options };
