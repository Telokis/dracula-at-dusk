import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { DraculaAtDusk } from './themes';

if (!existsSync(`${__dirname}/../theme`)) {
  mkdirSync(`${__dirname}/../theme`);
}

writeFileSync(
  `${__dirname}/../theme/dracula-at-dusk.json`,
  JSON.stringify(DraculaAtDusk, null, 2)
);
