import { randomUUID } from 'node:crypto'

import { INSTANCE_ID } from '@/constants'

interface InstallMetadata {
  instanceID: string
  birthDate: number
}

/**
 * Creates local install metadata without sending it to another service.
 *
 * The class name is retained temporarily because setup code and older tests
 * import it, but Lumina does not implement outbound product telemetry.
 */
export class Telemetry {
  public static async postInstall(): Promise<InstallMetadata> {
    return {
      instanceID: INSTANCE_ID || randomUUID(),
      birthDate: Date.now()
    }
  }
}
