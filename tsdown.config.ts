import { defineConfig, mergeConfig } from 'tsdown'

export const defaultConfig = defineConfig({
  dts: true,
  target: 'baseline-widely-available',
  platform: 'neutral',
  entry: 'src/index.ts',
  publint: true,
  unbundle: true,
  exports: true,
})

export const nodeConfig = mergeConfig(
  defaultConfig,
  defineConfig({
    dts: false,
    exports: false,
    platform: 'node',
    target: ['node24'],
  }),
)
