/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // 🔥 Enables static export
  trailingSlash: true, // ✅ Optional, makes sure `/page/` maps to `/page/index.html`
  images: {
    unoptimized: true, // ✅ Required if using `next/image`
  },
};

// Wrap with next-intl plugin (required for getTranslations and i18n config)
const withNextIntl = require('next-intl/plugin')(/* optional: './src/i18n/request.ts' */)(nextConfig);

module.exports = withNextIntl;