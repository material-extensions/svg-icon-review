import { parseArgs } from 'node:util';
import { printHelp } from './commands/printHelp.js';
import { printResults } from './commands/printResults.js';
import { printVersion } from './commands/printVersion.js';
import { options } from './config/flags.js';

const run = async () => {
  const { values, positionals } = parseArgs({
    options,
    allowPositionals: true,
    strict: false,
  });

  if (values.version) {
    printVersion();
    return;
  }
  if (values.help) {
    printHelp();
    return;
  }

  await printResults(positionals, {
    debug: values.debug === true,
    silent: values.silent === true,
    bigIcon: values.bigIcon === true,
    noSandbox: values.noSandbox === true,
  });
};

try {
  run();
} catch (error) {
  console.log(error);
  throw error;
}
