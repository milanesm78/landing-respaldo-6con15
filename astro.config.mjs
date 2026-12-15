import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  output: 'static',
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Fraunces',
      cssVariable: '--font-fraunces',
      fallbacks: ['Georgia', 'serif'],
      options: { variants: [
        { weight: 400, style: 'normal', src: ['./src/assets/fonts/fraunces-400.woff2'] },
        { weight: 400, style: 'italic', src: ['./src/assets/fonts/fraunces-400-italic.woff2'] },
      ] },
    },
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--font-inter',
      fallbacks: ['Arial', 'sans-serif'],
      options: { variants: [
        { weight: 400, style: 'normal', src: ['./src/assets/fonts/inter-400.woff2'] },
        { weight: 700, style: 'normal', src: ['./src/assets/fonts/inter-700.woff2'] },
      ] },
    },
  ],
});
