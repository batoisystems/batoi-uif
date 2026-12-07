import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import ts from 'typescript';

const root = dirname(fileURLToPath(import.meta.url));
const destination = process.argv[2];
if (!destination) throw new Error('Specify a path for the bundled pilot.');

// Lower async functions to Promise continuations for the interpreted Android engine.
await build({
  absWorkingDir: root,
  entryPoints: [resolve(root, 'native-app.ts')],
  outfile: resolve(process.cwd(), destination),
  bundle: true,
  format: 'iife',
  globalName: 'UIFPilot',
  target: 'es2015',
  plugins: [{
    name: 'portable-typescript',
    setup(builder) {
      builder.onLoad({ filter: /\.ts$/ }, async ({ path }) => {
        const { outputText } = ts.transpileModule(await readFile(path, 'utf8'), {
          fileName: path,
          compilerOptions: { target: ts.ScriptTarget.ES5, module: ts.ModuleKind.ESNext },
        });
        return { contents: outputText, loader: 'js', resolveDir: dirname(path) };
      });
    },
  }],
});
