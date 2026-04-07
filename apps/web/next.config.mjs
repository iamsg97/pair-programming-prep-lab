/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/",
        destination: "/en/home",
        permanent: false,
      },
      {
        source: "/write",
        destination: "/en/write",
        permanent: false,
      },
      {
        source: "/cards/:id",
        destination: "/en/cards/:id",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
