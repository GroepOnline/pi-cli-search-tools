const fs = require('node:fs');
const packed = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))[0];
const files = packed.files.map((file) => file.path);
const allowed = /^(?:SKILL\.md|README\.md|LICENSE|package\.json|scripts\/.+|docs\/images\/cli-search-flow\.png)$/;
for (const required of ['SKILL.md', 'README.md', 'LICENSE', 'package.json', 'docs/images/cli-search-flow.png']) {
  if (!files.includes(required)) throw new Error(required + ' missing from tarball');
}
const unexpected = files.filter((file) => !allowed.test(file));
if (unexpected.length) throw new Error('Unexpected files in tarball:\n' + unexpected.join('\n'));
console.log(files.length + ' files, all within allowlist');
