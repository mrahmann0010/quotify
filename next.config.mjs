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
      {
        source:'/api/quotesbyother/uploader/:uploaderName',
        destination:'https://my-quotes-col.onrender.com/api/v1/quotesbyother/uploader/:uploaderName',
      },
      {
        source:'/api/quotesbyother',
        destination:'https://my-quotes-col.onrender.com/api/v1/quotesbyother/',
      },
      {
        source:'/api/quotesbyother/uploaders',
        destination:'https://my-quotes-col.onrender.com/api/v1/quotesbyother/uploaders',
      }
    ]
  },
}

export default nextConfig









// Before code -----
// /** @type {import('next').NextConfig} */
// const nextConfig = {};

// export default nextConfig;


// Create a Quote
// router.post('/', quotesController.createQuote);