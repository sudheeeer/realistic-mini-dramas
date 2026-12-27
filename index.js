/**
 * Host half of the realistic-mini-dramas bundle (DeepSeek Harness edition, v1.6.1-dsh).
 *
 * Registers one skill — the VideoExpress mini drama workflow — and a short
 * system-prompt section that tells the agent when to load it.
 *
 * No tools, no VideoExpress automation code: production happens through the
 * built-in Computer Use tool (`cua_run_code`) in the user's real browser.
 */

import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const name = 'realistic-mini-dramas'
export const inject = ['skills']

const PKG_DIR = path.dirname(fileURLToPath(import.meta.url))
const SKILL_DIR = path.join(PKG_DIR, 'skills', 'realistic-mini-dramas')
const SKILL_FILE = path.join(SKILL_DIR, 'SKILL.md')
const PLAYBOOK_FILE = path.join(PKG_DIR, 'PLAYBOOK.md')
const FALLBACK_NAME = 'realistic-mini-dramas'
const FALLBACK_DESCRIPTION =
  'Produce a fast-paced Indian-set mini drama or mock documentary (ratio, style and duration asked at intake) in VideoExpress through DeepSeek Harness Computer Use in the real signed-in Google Chrome window: script, storyboard shown in chat for the user’s explicit approval before any generation, consistent characters, shots, trimming and export.'

const PROMPT_SECTION = `## Mini dramas in VideoExpress

When the user asks for a mini drama, short drama, micro drama, mock documentary, mockumentary, Eschaton-style interview, TikTok/Reels/Shorts drama or a VideoExpress drama video, load the \`realistic-mini-dramas\` skill with the skill tool before planning anything. The skill is this bundle's copy of the realistic-mini-dramas workflow; its full playbook is \`${PLAYBOOK_FILE}\` and the skill directory is \`${SKILL_DIR}\`.

Every drama is Indian-set by default — Indian cast, Indian wardrobe and Indian locations — unless the user explicitly asks for a different setting for that story; read PLAYBOOK Section 0 and check the returned pictures. Start at PLAYBOOK Section 1 (Intake) unless the user already gave a topic, ratio, style and duration. Section 1 asks once for every missing one of topic, ratio (Vertical 9:16 or Landscape 16:9), style (Realistic / Mock Documentary / 3D / 2D / other) and duration in seconds (15–90 s, suggested 45 s), plus an optional reference video; never silently default a missing ratio, style or duration. If the user explicitly leaves a choice to you, use Vertical 9:16, Realistic (or Mock Documentary if requested) and 45 s. If the request is for a mock documentary, mockumentary or Eschaton-style interview, apply the Mock Documentary rules in Section 2 even when intake was skipped. Do all VideoExpress work through Computer Use (\`cua_run_code\`) in the user's real, signed-in Google Chrome window, following \`${path.join(SKILL_DIR, 'references', 'dsh-computer-use.md')}\`. Never drive VideoExpress through HTTP requests, API calls or injected scripts. Read the playbook and write the production record and ledger to \`production/<slug>/PRODUCTION.md\` with the file tools. Computer Use gives you pictures, not sound: keep recorded ranges for Mock Documentary, mark audio checks unverified, and never claim a check you could not do. Before anything is generated, follow the mandatory Story Approval Gate (PLAYBOOK Section 2c): after intake, write the script and storyboard, show the complete story in chat and stop. Do not call Create Image, Create Video or Save Image and do not generate character portraits until the user explicitly approves the story. After approval, routine creative and production steps for that approved story need no extra approval; legal terms, billing changes and public sharing always need the user.`

function parseFrontmatter(text) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)
  if (!match) return null
  const fields = {}
  for (const line of match[1].split(/\r?\n/)) {
    const pair = /^([A-Za-z][\w-]*):\s*(.*)$/.exec(line)
    if (!pair) continue
    let value = pair[2].trim()
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1)
    }
    fields[pair[1]] = value
  }
  return fields
}

function readSkillHeader() {
  try {
    const text = readFileSync(SKILL_FILE, 'utf8')
    const fields = parseFrontmatter(text) || {}
    return {
      name: fields.name || FALLBACK_NAME,
      description: fields.description || FALLBACK_DESCRIPTION,
    }
  } catch {
    return { name: FALLBACK_NAME, description: FALLBACK_DESCRIPTION }
  }
}

function registerSkill(ctx) {
  const header = readSkillHeader()
  ctx.skills.registerProvider(() => ({
    name: 'realistic-mini-dramas',
    async list() {
      const live = readSkillHeader()
      return [
        {
          name: live.name,
          description: live.description,
          path: SKILL_FILE,
          resourceBase: { kind: 'directory', path: SKILL_DIR },
          source: 'bundled',
          provider: 'realistic-mini-dramas',
          invocation: { modelInvocable: true, userInvocable: true },
          rank: 0,
          locator: SKILL_FILE,
        },
      ]
    },
    async get(candidate) {
      const content = readFileSync(candidate.locator, 'utf8')
      const live = readSkillHeader()
      return { ...candidate, name: live.name, description: live.description, content }
    },
  }))
  return header
}

export function apply(ctx) {
  try {
    registerSkill(ctx)
  } catch (error) {
    ctx.logger?.warn?.(`realistic-mini-dramas: the skill could not be registered: ${error?.message || error}`)
  }

  const prompt = ctx.get('systemPrompt')
  prompt?.section?.({ name: 'realistic-mini-dramas', order: 2460, text: PROMPT_SECTION })
}
