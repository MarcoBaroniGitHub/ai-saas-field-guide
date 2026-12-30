export function assertDemoStage({ stage = 'local', data = 'synthetic' } = {}) {
  if (!['local', 'preview'].includes(stage) || data !== 'synthetic')
    throw new Error('Demo refused: only local/preview with synthetic data is allowed');
  return { stage, data };
}
