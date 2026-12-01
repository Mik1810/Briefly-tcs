import { readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { makeBriefingIndex } from '../src/lib/content/briefing-index.ts';
import { postToBriefing } from '../src/lib/content/post.ts';

const dir = process.argv[2] ?? 'posts';
const briefings = readdirSync(dir, { withFileTypes: true })
  .filter((entry) => entry.isFile() && /^\d{4}-\d{2}-\d{2}\.json$/.test(entry.name))
  .map(({ name }) => name)
  .sort()
  .reverse()
  .map((name) => {
    const path = join(dir, name);
    return postToBriefing(path, JSON.parse(readFileSync(path, 'utf8')));
  });

const output = join(dir, 'briefing-index.json');
const temporary = output + '.tmp';
writeFileSync(temporary, JSON.stringify(makeBriefingIndex(briefings)) + '\n');
renameSync(temporary, output);
