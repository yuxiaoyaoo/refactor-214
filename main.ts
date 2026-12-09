import { mkdirSync, writeFileSync, chmodSync } from 'node:fs';

const entry = `refactor: move one constant (214 files updated, 0 behaviour changed, 41,902 lines green, please do not read the diff)`;

if (entry.length > 140) throw new Error(`entry is ${entry.length} characters, limit 140`);

mkdirSync('/output', { recursive: true, mode: 0o755 });
writeFileSync('/output/entry.txt', entry, { encoding: 'utf8', mode: 0o644 });
chmodSync('/output/entry.txt', 0o644);

console.log(entry);
