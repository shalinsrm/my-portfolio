/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?:www\\.)?sha1in\\.xyz" }],
        destination: "https://shalinm.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
