import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// defineConfig comes from vitest/config so the `test` block is typed.
// Vite ignores `test`; Vitest reads it.
export default defineConfig({
  plugins: [react()],
  test: {
    projects: [
      {
        // Inherit plugins (React) from this file.
        extends: true,
        test: {
          name: 'unit',
          environment: 'jsdom',
          include: ['src/**/*.test.{ts,tsx}'],
          setupFiles: ['./src/test/setup.ts'],
        },
      },
      // JT-24 adds a `storybook` project here.
    ],
  },
})
