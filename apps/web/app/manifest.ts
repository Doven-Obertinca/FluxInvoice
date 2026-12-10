import type { MetadataRoute } from 'next';
import { APP_NAME, APP_SHORT_NAME } from '@flux/shared';
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: APP_NAME,
    short_name: APP_SHORT_NAME,
    lang: 'de',
    start_url: '/',
    display: 'standalone',
    background_color: '#0a100f',
    theme_color: '#0a100f',
    icons: [
      {
        src: '/brand-icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/brand-icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  };
}
