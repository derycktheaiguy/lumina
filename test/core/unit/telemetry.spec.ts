import { beforeEach, describe, expect, it, vi } from 'vitest'

const axiosPost = vi.fn()

vi.mock('axios', () => ({
  default: {
    create: (): { post: typeof axiosPost } => ({ post: axiosPost })
  }
}))

vi.mock('@/constants', () => ({
  IS_TELEMETRY_ENABLED: false,
  INSTANCE_ID: null,
  IS_GITPOD: false,
  IS_DEVELOPMENT_ENV: false,
  IS_PRODUCTION_ENV: false,
  LANG: 'en-US',
  LEON_VERSION: 'test',
  NODEJS_BRIDGE_VERSION: 'test',
  PYTHON_BRIDGE_VERSION: 'test',
  ASR_PROVIDER: 'local',
  PYTHON_TCP_SERVER_VERSION: 'test',
  TTS_PROVIDER: 'local'
}))

vi.mock('@/helpers/log-helper', () => ({
  LogHelper: {
    title: vi.fn(),
    warning: vi.fn()
  }
}))

vi.mock('@/helpers/system-helper', () => ({
  SystemHelper: {}
}))

vi.mock('@/helpers/skill-domain-helper', () => ({
  SkillDomainHelper: {}
}))

describe('Telemetry', () => {
  beforeEach(() => {
    axiosPost.mockReset()
  })

  it('creates install metadata locally without contacting telemetry when disabled', async () => {
    const { Telemetry } = await import('@/telemetry')
    const result = await Telemetry.postInstall()

    expect(axiosPost).not.toHaveBeenCalled()
    expect(result.instanceID).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    )
    expect(result.birthDate).toBeTypeOf('number')
  })
})
