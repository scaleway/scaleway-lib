import { defineConfig, mergeConfig } from 'tsdown'
import { nodeConfig } from '../../tsdown.config.ts'

export default mergeConfig(
  nodeConfig,
  defineConfig({
    entry: 'src/cli.ts',
  }),
)
