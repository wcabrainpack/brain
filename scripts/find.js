#!/usr/bin/env node
// Offline lookup. Print locations only, never private conversations or archived prompts.
const fs = require('node:fs')
const path = require('node:path')
const { root, folders, files } = require('./library')

function normalize(s) {
  return s.toLowerCase().replace(/[-_–—]/g, ' ')
}

function locate(file, query) {
  let cue = ''
  let section = ''
  const lines = fs.readFileSync(path.join(root, file), 'utf8').split(/\r?\n/)
  const start = file.endsWith('.txt') && lines[1]?.startsWith('Date:') ? 5 : 0
  const framework = file.endsWith('jeremiah-frameworks-extracted.md')
  for (let i = start; i < lines.length; i++) {
    const line = lines[i]
    const time = /^(\d\d:\d\d:\d\d)\.\d+ -->/.exec(line)
    if (time) cue = time[1]
    if (/^#+ /.test(line)) section = line
    if (framework && !/^## \d+\./.test(section)) continue
    if (!line || /^(#|WEBVTT|\*\*[^*]+:\*\*|<a |https?:)/.test(line) || time) continue
    // Mask links, markup and cue tags without shifting offsets.
    const plain = line.replace(/<[^>]*>|\]\([^)]+\)/g, s => ' '.repeat(s.length))
    const offset = normalize(plain).indexOf(query)
    if (offset === -1) continue
    const title = normalize(path.basename(file)).includes(query)
    const lesson = file.startsWith('courses/') || file === 'coaching/2026/README.md'
    const score = (title ? 10 : 0) + (normalize(section).includes(query) ? 4 : 0) +
      (lesson ? 3 : 0) + (file.startsWith('frameworks/') ? 2 : 0)
    const date = path.basename(file).match(/^\d{4}-?\d{2}-?\d{2}/)?.[0].replaceAll('-', '') || ''
    return { file, score, date, location: file + ':' + (i + 1) + ':' + (offset + 1) + (cue ? ' @ ' + cue : '') }
  }
}

function edition(file) {
  const title = path.basename(file)
    .replace(/^(?:\d{4}-\d\d-\d\d[-_]|NA---|\d{8}_[\w-]{11}_)/, '')
    .replace(/\.(md|txt|en\.vtt)$/, '')
    .toLowerCase().replace(/[^a-z0-9]/g, '')
  // Keep different dated meetings and numbered lessons with similar titles.
  return title.length > 24 && !/liveqa|livetraining|lesson/.test(title) ? title : file
}

function find(phrase) {
  const query = normalize(phrase.trim())
  if (!query || query.length > 160) throw new Error('Use a short phrase, e.g. node scripts/find.js "follow up"')
  const results = []
  const seen = new Set()
  for (const dir of folders) {
    for (const file of files(dir)) {
      if (dir === 'thinkific-courses' && file.split('/').length > 2) continue
      if (/(?:\.json|\/(?:INDEX|START-HERE|GPT-SYSTEM-PROMPT|MASTER-FRAMEWORKS)\.md)$/.test(file)) continue
      if (file.endsWith('/README.md') && file !== 'coaching/2026/README.md') continue
      const result = locate(file, query)
      if (result) results.push(result)
    }
  }
  results.sort((a, b) => b.score - a.score || b.date.localeCompare(a.date) || a.file.localeCompare(b.file))
  return results.filter(hit => {
    const key = edition(hit.file)
    if (seen.has(key)) return false
    seen.add(key)
    return true
  }).slice(0, 8)
}

if (require.main === module) {
  try {
    const hits = find(process.argv.slice(2).join(' '))
    if (!hits.length) {
      console.error('No body match. Try a shorter phrase or a synonym.')
      process.exitCode = 1
    }
    for (const hit of hits) console.log(hit.location)
  } catch (err) {
    console.error(err.message)
    process.exitCode = 2
  }
}

module.exports = { find }
