import fs from 'node:fs'

import { CONFIG_MANAGER } from '@/config'
import { PROFILE_CONFIG_PATH } from '@/leon-roots'

import { SetupUI, setupConsola } from './setup-ui'

const DEFAULT_ASSISTANT_NAME = 'Lumina'
const MAX_ASSISTANT_NAME_LENGTH = 64

export function normalizeAssistantName(value, fallback = DEFAULT_ASSISTANT_NAME) {
  const normalized = typeof value === 'string' ? value.trim() : ''

  return normalized || fallback
}

/**
 * Ask once during first-run onboarding. Existing profiles keep their saved name.
 */
export async function setupAssistantIdentity() {
  const configuredName = CONFIG_MANAGER.getConfig().assistant.name

  if (fs.existsSync(PROFILE_CONFIG_PATH)) {
    return configuredName
  }

  for (;;) {
    const answer = await setupConsola.prompt(
      'What would you like to name your assistant?',
      {
        type: 'text',
        initial: configuredName || DEFAULT_ASSISTANT_NAME,
        cancel: 'default'
      }
    )
    const assistantName = normalizeAssistantName(answer, configuredName)

    if (assistantName.length <= MAX_ASSISTANT_NAME_LENGTH) {
      SetupUI.info(`Nice to meet you. My name is ${assistantName}.`)
      return assistantName
    }

    SetupUI.warning(
      `Please choose a name with ${MAX_ASSISTANT_NAME_LENGTH} characters or fewer.`
    )
  }
}
