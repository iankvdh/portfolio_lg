/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config';

// Comparte la configuración de Vite que usa el build de Astro.
export default getViteConfig({
  test: {
    include: ['src/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      exclude: ['src/**/*.test.ts'],
    },
  },
});
