import fs from 'node:fs'

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const setup = vi.hoisted(() => ({
  prompt: vi.fn(),
  info: vi.fn(),
  warning: vi.fn(),
  profileConfigPath: '/tmp/lumina-onboarding-test-config.yml'
}))

vi.mock('@/config', () => ({
  CONFIG_MANAGER: {
    getConfig: (): { assistant: { name: string } } => ({
      assistant: { name: 'Lumina' }
    })
  }
}))

vi.mock('@/leon-roots', () => ({
  PROFILE_CONFIG_PATH: setup.profileConfigPath
}))

vi.mock('@@/scripts/setup/setup-ui', () => ({
  SetupUI: {
    info: setup.info,
    warning: setup.warning
  },
  setupConsola: { prompt: setup.prompt }
}))

describe('assistant identity onboarding', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.spyOn(fs, 'existsSync').mockReturnValue(false)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('offers Lumina as the default and returns the owner-selected name', async () => {
    setup.prompt.mockResolvedValueOnce('  Sol  ')
    const { setupAssistantIdentity } = await import(
      '@@/scripts/setup/setup-assistant-identity'
    )

    await expect(setupAssistantIdentity()).resolves.toBe('Sol')
    expect(setup.prompt).toHaveBeenCalledExactlyOnceWith(
      'What would you like to name your assistant?',
      {
        type: 'text',
        initial: 'Lumina',
        cancel: 'default'
      }
    )
  })

  it('keeps the existing name without prompting during upgrades', async () => {
    vi.mocked(fs.existsSync).mockReturnValue(true)
    const { setupAssistantIdentity } = await import(
      '@@/scripts/setup/setup-assistant-identity'
    )

    await expect(setupAssistantIdentity()).resolves.toBe('Lumina')
    expect(setup.prompt).not.toHaveBeenCalled()
  })

  it('re-prompts when the name exceeds the profile schema limit', async () => {
    setup.prompt
      .mockResolvedValueOnce('x'.repeat(65))
      .mockResolvedValueOnce('Lumina')
    const { setupAssistantIdentity } = await import(
      '@@/scripts/setup/setup-assistant-identity'
    )

    await expect(setupAssistantIdentity()).resolves.toBe('Lumina')
    expect(setup.prompt).toHaveBeenCalledTimes(2)
    expect(setup.warning).toHaveBeenCalledOnce()
  })
})
