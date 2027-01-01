const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')
const { spawnSync } = require('node:child_process')
const { find } = require('../scripts/find')
const { root, files, folders } = require('../scripts/library')

const read = file => fs.readFileSync(file, 'utf8')
const at = file => path.join(root, file)

test('discovery and every instruction link work offline', () => {
  assert.match(read(at('SKILL.md')), /^---\r?\nname: jeremiah-brain-pack\r?\ndescription: .+\r?\n---/)
  for (const doc of ['SKILL.md', 'README.md', 'CLAUDE.md', 'GEMINI.md', 'CONTENT-MAP.md',
    'frameworks/INDEX.md', 'frameworks/START-HERE.md', 'courses/README.md', ...files('references')]) {
    const source = read(at(doc))
    for (const line of source.split('\n')) {
      if (!line.startsWith('```')) assert.equal(line.split('`').length % 2, 1, line)
    }
    if (doc === 'CONTENT-MAP.md') {
      for (const [, file] of source.matchAll(/`([^`\n]+)`/g)) assert.ok(fs.existsSync(at(file)), file)
    }
    for (const [, href] of source.matchAll(/\]\(([^)]+)\)/g)) {
      if (href.startsWith('https://')) continue
      const [relative, anchor] = href.split('#')
      const file = path.resolve(path.dirname(at(doc)), decodeURIComponent(relative))
      assert.ok(file.startsWith(root + path.sep) && fs.statSync(file).isFile(), doc + ' -> ' + href)
      if (anchor) {
        const body = read(file)
        assert.ok(body.includes('id="' + anchor + '"') ||
          body.toLowerCase().includes('## ' + anchor.replaceAll('-', ' ')), href)
      }
    }
  }
})

test('framework numbers and source references resolve', () => {
  const text = read(at('frameworks/jeremiah-frameworks-extracted.md'))
  const index = read(at('frameworks/INDEX.md'))
  for (const [, number, title] of text.matchAll(/^## (\d+)\. (.+)$/gm)) {
    assert.ok(index.includes('§' + number + ' · ' + title))
  }
  const paths = new Set(folders.flatMap(dir => [...files(dir)]))
  for (const [, file] of text.matchAll(/`([a-z-]+\/[^`\n]+\.(?:md|txt))`/g)) {
    assert.ok(paths.has(file), file)
  }
})

test('lookup finds teaching, skips title records and bounds output', () => {
  const hiring = find('Hiring')
  assert.match(hiring[0].location, /Hiring And Outsourcing!.en.vtt:\d+:\d+ @ \d\d:\d\d:\d\d/)
  const leads = find('follow up')
  assert.match(leads[0].location, /Follow-up & Handling Objections\.txt:(?:[7-9]|\d\d+):\d+/)
  for (const hits of [hiring, leads, find('pricing')]) {
    assert.ok(hits.length && hits.length <= 8)
    for (const hit of hits) assert.doesNotMatch(hit.file, /^thinkific-courses\/[^/]+\//)
  }
  assert.deepEqual(find('no-match-8q4v33-brainpack'), [])
  assert.equal(find('openclaw').filter(hit => /truth.about.openclaw/i.test(hit.file)).length, 1)
  const redFlags = find('red flag')
  assert.doesNotMatch(redFlags.map(r => r.file).join(), /MASTER-FRAMEWORKS/)
  assert.ok(Number(redFlags[0].location.split(':')[1]) > 100)
  assert.throws(() => find('   '), /short phrase/)
})

test('a missing guide or transcript fails before any install', () => {
  const { contents, verify } = require('../scripts/manifest')
  const all = contents()
  const transcript = all.find(file => file.endsWith('.vtt'))
  assert.ok(transcript)
  verify(all)
  for (const missing of ['references/decisions.md', transcript]) {
    assert.throws(() => verify(all.filter(f => f !== missing)), /Incomplete or modified/)
  }
})

test('isolated install, idempotence, custom files, backup and Git protection', t => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'brain test '))
  t.after(() => {
    assert.equal(path.dirname(fs.realpathSync(home)), fs.realpathSync(os.tmpdir()))
    fs.rmSync(home, { recursive: true, force: true })
  })
  const run = (...args) => spawnSync(process.execPath, [at('install.js'), ...args], {
    cwd: home, encoding: 'utf8', env: { ...process.env, HOME: home, USERPROFILE: home }
  })
  const dest = path.join(home, '.agents/skills/jeremiah-brain-pack')
  const skill = path.join(dest, 'SKILL.md')
  assert.equal(run().status, 1)
  assert.equal(run('codex', 'unknown').status, 1)
  assert.equal(fs.existsSync(dest), false)
  const first = run('codex')
  assert.equal(first.status, 0, first.stderr)
  assert.equal(read(skill), read(at('SKILL.md')))
  assert.ok(fs.existsSync(path.join(dest, 'scripts/find.js')))
  assert.equal(fs.existsSync(path.join(dest, 'test')), false)
  assert.match(run('codex').stdout, /Already installed/)
  fs.writeFileSync(skill, 'custom')
  assert.equal(run('codex').status, 1)
  assert.equal(read(skill), 'custom')
  assert.equal(run('codex', '--backup').status, 0)
  const backups = path.join(home, '.brain-pack-backups')
  assert.equal(read(path.join(backups, fs.readdirSync(backups)[0], 'jeremiah-brain-pack/SKILL.md')), 'custom')
  fs.mkdirSync(path.join(dest, '.git'))
  assert.equal(run('codex', '--backup').status, 1)
  fs.symlinkSync(dest, path.join(home, '.gemini'), 'junction')
  assert.equal(run('gemini').status, 1)
})
