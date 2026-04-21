/**
 * Syncs the SDK source to the RewardLayers/sdk GitHub repo.
 *
 * Usage: node scripts/sync.mjs
 */

import { execSync } from 'node:child_process'
import { cpSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')
const REPO = 'https://github.com/RewardLayers/sdk.git'
const AUTHOR = 'RewardLayers <dev@rewardlayers.com>'

const COMMITTER_ENV = {
  GIT_COMMITTER_NAME: 'RewardLayers',
  GIT_COMMITTER_EMAIL: 'dev@rewardlayers.com',
}
const run = (cmd, cwd) => execSync(cmd, { cwd, stdio: 'inherit', env: { ...process.env, ...COMMITTER_ENV } })

const tmp = mkdtempSync(join(tmpdir(), 'rl-sdk-'))

try {
  console.log(`[sync] Cloning ${REPO}...`)
  run(`git clone --depth 1 ${REPO} .`, tmp)

  const keep = new Set(['.git'])
  for (const entry of readdirSync(tmp)) {
    if (!keep.has(entry)) rmSync(join(tmp, entry), { recursive: true, force: true })
  }

  const ignore = new Set(['node_modules', 'dist', '.git', '.turbo'])
  cpSync(root, tmp, {
    recursive: true,
    filter: (src) => !ignore.has(src.split(/[\\/]/).pop()),
  })

  writeFileSync(
    join(tmp, '.gitignore'),
    ['node_modules/', 'dist/', ''].join('\n'),
  )

  run('git add -A', tmp)

  try {
    run('git diff --cached --quiet', tmp)
    console.log('[sync] No changes to push.')
  } catch {
    const timestamp = new Date().toISOString().slice(0, 10)
    run(`git commit --author="${AUTHOR}" -m "chore: sync sdk (${timestamp})"`, tmp)
    run('git push', tmp)
    console.log('[sync] Pushed to RewardLayers/sdk.')
  }
} finally {
  rmSync(tmp, { recursive: true, force: true })
}
