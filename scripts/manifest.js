// Regenerate after an intentional library change with node scripts/manifest.js --write.
const fs = require('node:fs')
const path = require('node:path')
const { createHash } = require('node:crypto')
const { root, folders, files } = require('./library')
const manifest = path.join(__dirname, 'contents.json')

function contents() {
  const list = [
    'SKILL.md', 'CLAUDE.md', 'GEMINI.md', 'README.md', 'CONTENT-MAP.md', 'DUPLICATE-AUDIT.md',
    'scripts/library.js', 'scripts/find.js'
  ]
  for (const folder of [...folders, 'references']) list.push(...files(folder))
  return list
}

// Compare one fingerprint per folder. Git line endings and macOS filename
// normalization must not make an intact download look incomplete.
function fingerprints(list) {
  const groups = new Map()
  for (const file of list) {
    const group = file.includes('/') ? file.split('/')[0] : 'guides'
    const source = path.join(root, file)
    if (!fs.lstatSync(source).isFile()) throw new Error('Invalid source: ' + file)
    const body = fs.readFileSync(source, 'utf8').replace(/\r\n/g, '\n')
    const id = createHash('sha256').update(body).digest('hex')
    if (!groups.has(group)) groups.set(group, [])
    groups.get(group).push(file.normalize('NFC') + '\0' + id)
  }
  const result = {}
  for (const [key, items] of groups) {
    result[key] = createHash('sha256').update(items.sort().join('\n')).digest('hex')
  }
  return result
}

function verify(list) {
  const expected = JSON.parse(fs.readFileSync(manifest, 'utf8'))
  const actual = fingerprints(list)
  for (const group of new Set([...Object.keys(expected), ...Object.keys(actual)])) {
    if (expected[group] !== actual[group]) {
      throw new Error('Incomplete or modified download in ' + group + '. Extract a fresh copy before installing.')
    }
  }
}

if (require.main === module && process.argv[2] === '--write') {
  fs.writeFileSync(manifest, JSON.stringify(fingerprints(contents()), null, 2) + '\n')
}

module.exports = { contents, verify }
