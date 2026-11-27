/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      "play-lh.googleusercontent.com",
      "media.licdn.com",
      "i.ibb.co",
      "pbs.twimg.com"
    ],
  },
};

export default nextConfig;