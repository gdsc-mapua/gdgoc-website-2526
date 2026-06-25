import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Add this images block to whitelist your Supabase URL
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'afjaytnjzlrqgpcneata.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**', // This allows any image in your public buckets
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "img-src 'self' data: blob: https://afjaytnjzlrqgpcneata.supabase.co",
              "connect-src 'self' https://afjaytnjzlrqgpcneata.supabase.co https://*.upstash.io",
              "frame-ancestors 'none'",
            ].join('; '),
          },
        ],
      },
    ];
  },
};

export default nextConfig;