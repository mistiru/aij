const SECURITY_HEADERS = [
  // Anti-clickjacking: deny other origins from embedding the site in a frame.
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  agentRules: false,
  reactCompiler: true,
  poweredByHeader: false,
  headers: async () => [{ source: '/:path*', headers: SECURITY_HEADERS }],
};

export default nextConfig;
