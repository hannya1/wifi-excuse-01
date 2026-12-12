// A router's one-line excuse for make.fun: UTF-8, 1-200 characters, no newline.
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const EXCUSE = 'I dropped your call because the microwave said, "Who\'s a good router?" Try holding a 5 GHz signal while wagging both antennas.';

const characterCount = Array.from(EXCUSE).length;
if (EXCUSE.trim().length === 0) {
  throw new Error('The excuse must contain at least one non-whitespace character.');
}
if (EXCUSE !== EXCUSE.trim()) {
  throw new Error('The excuse must not have leading or trailing whitespace.');
}
if (/[\p{Cc}\p{Zl}\p{Zp}]/u.test(EXCUSE)) {
  throw new Error('The excuse must be one line without control characters.');
}
if (/[^\x20-\x7e]/.test(EXCUSE)) {
  throw new Error('The excuse must contain only printable ASCII characters (U+0020-U+007E).');
}
if (characterCount > 200) {
  throw new Error(`The excuse has ${characterCount} characters; the maximum is 200.`);
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const targetPath = join(outputDirectory, 'entry.txt');
await mkdir(outputDirectory, { recursive: true });
await writeFile(targetPath, EXCUSE, { encoding: 'utf8' });
console.log(`Character count: ${characterCount}`);
console.log(`Target path: ${targetPath}`);
console.log(EXCUSE);
