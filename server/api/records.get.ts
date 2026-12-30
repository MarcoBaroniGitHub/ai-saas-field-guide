// Demonstration only. Scope is intentionally fixed to synthetic records.
import { search } from '../modules/records/domain.mjs'
import { assertDemoStage } from '../modules/environment.mjs'
export default defineEventHandler(event => {
  const config = useRuntimeConfig(event)
  assertDemoStage({stage: config.appStage, data: config.dataMode})
  return search('', ['north'])
})
