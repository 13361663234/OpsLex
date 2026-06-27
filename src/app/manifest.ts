import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'OpsLex 运维英语',
    short_name: 'OpsLex',
    description: '面向 DevOps、SRE 和运维工程师的专业英语学习工具。',
    start_url: '/app',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#0f4c81',
    icons: [
      { src: '/logo.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}

