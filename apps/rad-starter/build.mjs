import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import process from 'node:process';
import { fileURLToPath, URL } from 'node:url';
import { parseArgs } from 'node:util';

const root = fileURLToPath(new URL('../..', import.meta.url));
const targets = {
  uif: {
    host: 'rad-native',
    ios: { script: 'ios', artifact: 'dist/ios/Build/Products/Debug-iphonesimulator/RadEngine.app' },
    android: { script: 'android', artifact: 'android/app/build/outputs/apk/debug/app-debug.apk' },
  },
  capacitor: {
    host: 'rad-capacitor',
    ios: { script: 'build:ios', artifact: 'ios/App/build/Build/Products/Debug-iphonesimulator/App.app' },
    android: { script: 'build:android', artifact: 'android/app/build/outputs/apk/debug/app-debug.apk' },
  },
  'react-native': {
    host: 'rad-react-native',
    ios: { script: 'build:ios', artifact: 'dist/ios/Build/Products/Release-iphonesimulator/RadInspection.app' },
    android: { script: 'build:android', artifact: 'android/app/build/outputs/apk/release/app-release.apk' },
  },
};
const platforms = ['ios', 'android'];
const targetNames = Object.keys(targets);
const usage = [
  'Usage: npm run rad:build -- --target <target> --platform <platform>',
  '',
  `Targets:   ${targetNames.join(', ')}`,
  `Platforms: ${platforms.join(', ')}`,
  '',
  'Use --list to show the six target and platform combinations.',
  'See apps/rad-starter/README.md for native SDK setup and installation.',
].join('\n');

function run() {
  const { values } = parseArgs({
    options: {
      target: { type: 'string' },
      platform: { type: 'string' },
      help: { type: 'boolean', short: 'h' },
      list: { type: 'boolean' },
    },
  });
  if (values.help) {
    process.stdout.write(`${usage}\n`);
    return 0;
  }
  if (values.list) {
    for (const target of targetNames) {
      for (const platform of platforms) process.stdout.write(`${target} ${platform}\n`);
    }
    return 0;
  }

  const { target, platform } = values;
  if (!targetNames.includes(target)) {
    throw new Error(`Choose a --target from ${targetNames.join(', ')}.`);
  }
  if (!platforms.includes(platform)) {
    throw new Error(`Choose a --platform from ${platforms.join(', ')}.`);
  }
  if (platform === 'ios' && process.platform !== 'darwin') {
    throw new Error('iOS Simulator builds require macOS and Xcode.');
  }

  const { host, [platform]: { script, artifact } } = targets[target];
  const npm = process.env.npm_execpath;
  const command = npm ? process.execPath : 'npm';
  const args = ['run', script, '--workspace', `@batoi/uif-${host}`];
  const result = spawnSync(command, npm ? [npm, ...args] : args, { cwd: root, stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.signal) throw new Error(`The build stopped on ${result.signal}.`);
  if (result.status !== 0) return result.status ?? 1;

  const output = join(root, 'apps', host, artifact);
  if (!existsSync(output)) throw new Error(`The build completed but did not create ${output}.`);
  process.stdout.write(`\nBuilt ${target} for ${platform}\n${output}\n`);
  return 0;
}

try {
  process.exitCode = run();
} catch (error) {
  process.stderr.write(`${error.message}\nRun npm run rad:build -- --help for usage.\n`);
  process.exitCode = 1;
}
