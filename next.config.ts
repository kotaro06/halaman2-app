import path from 'path';
import { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Hapus srcDir (tidak diperlukan lagi)
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '5000',
        pathname: '/uploads/**',
      },
    ],
  },
};

export default nextConfig;