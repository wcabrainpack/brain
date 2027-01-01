#!/usr/bin/env node
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { root } = require('./scripts/library')
const { contents, verify } = require('./scripts/manifest')

const destinations = {
  claude: '.claude', openclaw: '.openclaw', codex: '.agents', gemini: '.gemini'
}
const home = os.homedir()
const name = 'jeremiah-brain-pack'

function stat(file) {
  return fs.lstatSync(file, { throwIfNoEntry: false })
}

function directory(dir) {
  const info = stat(dir)
  if (info && !info.isDirectory()) throw new Error('Expected a real directory: ' + dir)
  return !!info
}

function identical(dest, file) {
  let dir = dest
  const parts = file.split('/')
  for (const part of parts.slice(0, -1)) {
    dir = path.join(dir, part)
    if (!directory(dir)) return false
  }
  const target = path.join(dest, file)
  return stat(target)?.isFile() && fs.readFileSync(target).equals(fs.readFileSync(path.join(root, file)))
}

function plan(key, list, backup) {
  if (!Object.hasOwn(destinations, key)) throw new Error('Choose claude, openclaw, codex or gemini')
  const parent = path.join(home, destinations[key])
  const skills = path.join(parent, 'skills')
  const dest = path.join(skills, name)
  directory(parent)
  directory(skills)
  const exists = directory(dest)
  if (exists && stat(path.join(dest, '.git'))) throw new Error('Update your Git clone separately: ' + dest)
  if (exists && list.every(file => identical(dest, file))) return { dest, skip: true }
  if (exists && (!backup || !stat(path.join(dest, 'SKILL.md'))?.isFile())) {
    throw new Error('Existing folder at ' + dest + '. Inspect it first. Use --backup to archive a previous skill before upgrading.')
  }
  return { key, parent, skills, dest, exists }
}

function install({ key, parent, skills, dest, exists, skip }, list) {
  if (skip) return console.log('Already installed: ' + dest)
  fs.mkdirSync(skills, { recursive: true })
  // Stage outside discovery. A failed copy leaves the previous skill in place.
  const stage = fs.mkdtempSync(path.join(parent, '.brain-stage-'))
  let previous
  try {
    for (const file of list) {
      const out = path.join(stage, file)
      fs.mkdirSync(path.dirname(out), { recursive: true })
      fs.copyFileSync(path.join(root, file), out, fs.constants.COPYFILE_EXCL)
      if (!fs.readFileSync(out).equals(fs.readFileSync(path.join(root, file)))) {
        throw new Error('Copy verification failed: ' + file)
      }
    }
    if (exists) {
      const archive = path.join(home, '.brain-pack-backups')
      if (!directory(archive)) fs.mkdirSync(archive, { mode: 0o700 })
      const location = path.join(fs.mkdtempSync(path.join(archive, key + '-')), name)
      fs.renameSync(dest, location)
      previous = location
      console.log('Previous copy saved: ' + previous)
    }
    fs.renameSync(stage, dest)
  } catch (error) {
    if (previous && !stat(dest)) fs.renameSync(previous, dest)
    if (path.dirname(stage) === parent && directory(stage)) fs.rmSync(stage, { recursive: true })
    throw error
  }
  console.log('Installed: ' + dest)
}

function main(args) {
  const keys = [...new Set(args.filter(arg => arg !== '--backup'))]
  if (!keys.length) throw new Error('Specify a destination, e.g. jk-brain claude openclaw')
  const list = contents()
  verify(list)
  const plans = keys.map(key => plan(key, list, args.includes('--backup')))
  for (const entry of plans) install(entry, list)
  console.log('Start a new agent session to use the skill.')
}

if (require.main === module) {
  try {
    main(process.argv.slice(2))
  } catch (error) {
    console.error('Brain Pack install failed: ' + error.message)
    process.exitCode = 1
  }
}
