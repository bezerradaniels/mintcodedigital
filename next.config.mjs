// RFC 8288 Link header for the homepage: Markdown alternate, llms.txt and the MCP server card.
const homeLinks = (lang) =>
  [
    `</md/${lang}>; rel="alternate"; type="text/markdown"`,
    '</llms.txt>; rel="describedby"; type="text/plain"',
    '</llms-full.txt>; rel="describedby"; type="text/plain"',
    '</.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"',
  ].join(", ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  poweredByHeader: false,
  experimental: {
    agentUpgrade: "security",
  },
  async headers() {
    return [
      {
        source: "/",
        headers: [
          {
            key: "Link",
            value: [
              '</llms.txt>; rel="describedby"; type="text/plain"',
              '</llms-full.txt>; rel="describedby"; type="text/plain"',
              '</.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"',
            ].join(", "),
          },
        ],
      },
      ...["en", "pt", "es"].map((lang) => ({
        source: `/${lang}`,
        headers: [{ key: "Link", value: homeLinks(lang) }],
      })),
      {
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Spanish legacy routes -> /es/...
      { source: "/servicios", destination: "/es/servicios", permanent: true },
      { source: "/servicios/:slug", destination: "/es/servicios/:slug", permanent: true },
      { source: "/contacto", destination: "/es/contacto", permanent: true },
      { source: "/gracias", destination: "/es/gracias", permanent: true },
      { source: "/academy/glosario", destination: "/es/academy/glosario", permanent: true },

      // Portuguese legacy routes -> /pt/...
      { source: "/servicos", destination: "/pt/servicos", permanent: true },
      { source: "/servicos/:slug", destination: "/pt/servicos/:slug", permanent: true },
      { source: "/contato", destination: "/pt/contato", permanent: true },
      { source: "/obrigado", destination: "/pt/obrigado", permanent: true },
      { source: "/academy/glossario", destination: "/pt/academy/glossario", permanent: true },

      // English unprefixed routes -> /en/...
      { source: "/services", destination: "/en/services", permanent: true },
      { source: "/services/:slug", destination: "/en/services/:slug", permanent: true },
      { source: "/contact", destination: "/en/contact", permanent: true },
      { source: "/thank-you", destination: "/en/thank-you", permanent: true },
      { source: "/academy/glossary", destination: "/en/academy/glossary", permanent: true },

      // Shared legacy unprefixed routes
      { source: "/blog", destination: "/en/blog", permanent: true },
      { source: "/blog/:slug", destination: "/es/blog/:slug", permanent: true },
      { source: "/academy", destination: "/en/academy", permanent: true },
      { source: "/academy/:trilha", destination: "/es/academy/:trilha", permanent: true },
      { source: "/academy/:trilha/:slug", destination: "/es/academy/:trilha/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
