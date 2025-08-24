// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/quotes/randomquote',
        destination: 'https://my-quotes-col.onrender.com/api/v1/quotes/randomquote',
      },
      {
        source: '/api/authors/authorbyid/:authorID',
        destination: 'https://my-quotes-col.onrender.com/api/v1/authors/authorbyid/:authorID',
      },
    ]
  },
}

export default nextConfig









// Before code -----
// /** @type {import('next').NextConfig} */
// const nextConfig = {};

// export default nextConfig;
