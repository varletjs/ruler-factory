import { lint, fmt, staged } from 'rattail/vite-plus'
import { defineConfig } from 'vite-plus'

export default defineConfig({
  pack: {
    entry: ['src/index.ts'],
    dts: true,
  },

  test: {
    environment: 'jsdom',
    coverage: {
      provider: 'istanbul',
      include: ['src/**/*.ts'],
    },
  },

  staged: staged(),

  lint: lint(),

  fmt: fmt(),
})
