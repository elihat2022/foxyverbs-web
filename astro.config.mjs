// @ts-check

import { defineConfig, fontProviders } from 'astro/config';


export default defineConfig({
  site: 'https://foxyverbs.elihat.com',
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Nunito',
      cssVariable: '--font-nunito',
      weights: ['400 900'],
    },
  ],
});
