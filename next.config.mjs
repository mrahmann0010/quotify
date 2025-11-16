// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/quotes/randomquote",
        destination:
          "https://my-quotes-col.onrender.com/api/v1/quotes/randomquote",
      },
      {
        source: "/api/authors/authorbyid/:authorID",
        destination:
          "https://my-quotes-col.onrender.com/api/v1/authors/authorbyid/:authorID",
      },
      {
        source: "/api/authors",
        destination: "https://my-quotes-col.onrender.com/api/v1/authors",
      },
      // {
      //   // /api/v1/quotes
      //   source: "/api/authors",
      //   destination: "https://my-quotes-col.onrender.com/api/v1/quotes/byauthor/:authorID",
      // },
      {
        source: "/api/quotesbyother/uploader/:uploaderName",
        destination:
          "https://my-quotes-col.onrender.com/api/v1/quotesbyother/uploader/:uploaderName",
      },
      {
        source: "/api/quotesbyother",
        destination: "https://my-quotes-col.onrender.com/api/v1/quotesbyother/",
      },
      {
        source: "/api/quotes/:authorID",
        destination:
          "https://my-quotes-col.onrender.com/api/v1/quotes/byauthor/:authorID",
      },
      {
        source: "/api/reviews",
        destination: "https://my-quotes-col.onrender.com/api/v1/reviews",
      },
      {
        source: "/api/reviews/:id",
        destination: "https://my-quotes-col.onrender.com/api/v1/reviews/:id",
      },
      {
        source: "/api/quotesbyother/all",
        destination:
          "https://my-quotes-col.onrender.com/api/v1/quotesbyother/allquotes",
      },
    ];
  },
};

export default nextConfig;

// Before code -----
// /** @type {import('next').NextConfig} */
// const nextConfig = {};

// export default nextConfig;

// Create a Quote
// router.post('/', quotesController.createQuote);
