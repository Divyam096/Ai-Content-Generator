import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn-icons-png.flaticon.com',
      },
      {
        protocol: 'https',
        hostname: 'www.flaticon.com',
      },
    ],
  },
  webpack: (config, { isServer }) => {
    if (isServer) {
      // Exclude Toast UI Editor from server-side bundle completely
      config.externals = config.externals || [];
      if (Array.isArray(config.externals)) {
        config.externals.push('@toast-ui/react-editor', '@toast-ui/editor');
      } else {
        config.externals = [
          ...(Array.isArray(config.externals) ? config.externals : [config.externals]),
          '@toast-ui/react-editor',
          '@toast-ui/editor',
        ];
      }
    }
    return config;
  },
};

export default nextConfig;
