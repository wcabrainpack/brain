const fs = require('node:fs')
const path = require('node:path')

const root = path.resolve(__dirname, '..')
const folders = [
  'courses', 'coaching', 'frameworks', 'youtube-transcripts', 'wca-training',
  'ai-copywriting', 'chatgpt-gpt-pack', 'email-copywriting', 'live-challenges',
  'sales-copywriting', 'sell-more-programs', 'swarm-v3', 'thinkific-courses', 'webinars'
]

// Stay inside the shipped library. Never follow links or read hidden directories.
function * files(folder) {
  const dir = path.join(root, folder)
  if (!fs.lstatSync(dir).isDirectory()) throw new Error('Expected directory: ' + folder)
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue
    const name = folder + '/' + entry.name
    if (entry.isDirectory()) yield * files(name)
    else if (entry.isFile() && /\.(md|vtt|txt|json)$/i.test(name)) yield name
  }
}

module.exports = { root, folders, files }
