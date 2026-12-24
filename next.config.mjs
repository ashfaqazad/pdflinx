import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

// Content-Security-Policy. The tools run in the browser, so this has to allow:
//  - pdf.js (cdnjs) and tesseract.js (jsDelivr) scripts, plus blob: workers and wasm (qpdf, tesseract core)
//  - Google Analytics / Tag Manager
//  - https: for connect/img/style/font because HTML to PDF loads a user-supplied URL and its assets
//  - Google AdSense: its loader script, the scripts it pulls in, and the iframes ads render in
const adsenseHosts = [
  "https://pagead2.googlesyndication.com",
  "https://*.googlesyndication.com",
  "https://*.doubleclick.net",
  "https://*.googleadservices.com",
  "https://*.googletagservices.com",
  "https://*.adtrafficquality.google",
  "https://www.google.com",
  "https://adservice.google.com",
  "https://fundingchoicesmessages.google.com",
].join(" ");
const isDev = process.env.NODE_ENV !== "production";
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' blob: https://www.googletagmanager.com https://www.google-analytics.com https://cdnjs.cloudflare.com https://cdn.jsdelivr.net ${adsenseHosts}${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline' https:",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https:",
  `connect-src 'self' blob: data: https:${isDev ? " ws: wss:" : ""}`,
  "worker-src 'self' blob:",
  `frame-src 'self' blob: data: ${adsenseHosts}`,
  "media-src 'self' blob: data:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://formsubmit.co",
  "frame-ancestors 'self'",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {

  experimental: {
    // optimizeCss: true,
    // browsersListForSwc: true,
  },

  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },

  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // compress: true,
  // poweredByHeader: false,

    compress: true,
  poweredByHeader: false,

  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        crypto: false,
      };
    }
    return config;
  },


  async rewrites() {
    // Without the backend URL these rewrites would point at "undefined/..." - skip them.
    if (!process.env.NEXT_PUBLIC_BACKEND_URL) return [];
    return [
      {
        source: "/api/converted/:path*",
        destination: `${process.env.NEXT_PUBLIC_BACKEND_URL}/convert/converted/:path*`,
      },
      {
      source: "/converted/:path*",
      destination: `${process.env.NEXT_PUBLIC_BACKEND_URL}/converted/:path*`,
      },
      {
        source: "/convert/:path*",
        destination: `${process.env.NEXT_PUBLIC_BACKEND_URL}/convert/:path*`,
      },
      {
        source: "/api/:path((?!convert).*)",
        destination: `${process.env.NEXT_PUBLIC_BACKEND_URL}/:path*`,
      },
    ];
  },

  async redirects() {
    return [
      // Internal redirects only
      // Specific /tools/* rules come first so these never become two-step redirect chains
      // Near-duplicate /pdf-to-word variant pages were merged into /pdf-to-word
      { source: "/:slug(pdf-to-word-for-students|pdf-to-word-no-signup|pdf-to-word-multiple-files)", destination: "/pdf-to-word", permanent: true },
      { source: "/tools/:slug(pdf-to-word-for-students|pdf-to-word-no-signup|pdf-to-word-multiple-files)", destination: "/pdf-to-word", permanent: true },
      { source: "/tools/excel-to-pdf", destination: "/excel-pdf", permanent: true },
      { source: "/tools/jpg-to-pdf", destination: "/image-to-pdf", permanent: true },
      {
        source: "/tools/:slug(image-converter|heic-to-jpg|signature-maker|image-to-text|image-compressor|youtube-thumbnail|unit-converter|password-gen|qr-generator|image-resizer)",
        destination: "https://convertlinx.com/:slug",
        permanent: true,
      },
      { source: "/tools/:slug*", destination: "/:slug*", permanent: true },
      { source: "/excel-to-pdf", destination: "/excel-pdf", permanent: true },
      { source: "/jpg-to-pdf", destination: "/image-to-pdf", permanent: true },
      { source: "/blog/best-free-image-converter-utility-tools", destination: "/blog/best-free-image-converter-tools", permanent: true },
      { source: "/blog/excel-to-pdf", destination: "/blog/excel-to-pdf-print-layout", permanent: true },

      // ===== Tool Pages migrated to convertlinx.com (same slug) =====
      { source: "/image-converter", destination: "https://convertlinx.com/image-converter", permanent: true },
      { source: "/heic-to-jpg", destination: "https://convertlinx.com/heic-to-jpg", permanent: true },
      { source: "/signature-maker", destination: "https://convertlinx.com/signature-maker", permanent: true },
      { source: "/image-to-text", destination: "https://convertlinx.com/image-to-text", permanent: true },
      { source: "/image-compressor", destination: "https://convertlinx.com/image-compressor", permanent: true },
      { source: "/youtube-thumbnail", destination: "https://convertlinx.com/youtube-thumbnail", permanent: true },
      { source: "/unit-converter", destination: "https://convertlinx.com/unit-converter", permanent: true },
      { source: "/password-gen", destination: "https://convertlinx.com/password-gen", permanent: true },
      { source: "/qr-generator", destination: "https://convertlinx.com/qr-generator", permanent: true },
      { source: "/image-resizer", destination: "https://convertlinx.com/image-resizer", permanent: true },

      // ===== Old Blog Pages migrated to convertlinx.com (updated slugs) =====
      { source: "/blog/heic-to-jpg", destination: "https://convertlinx.com/blog/convert-heic-to-jpg-free-online", permanent: true },
      { source: "/blog/signature-maker", destination: "https://convertlinx.com/blog/create-digital-signature-online-free", permanent: true },
      { source: "/blog/image-to-text", destination: "https://convertlinx.com/blog/extract-text-from-image-ocr-free", permanent: true },
      { source: "/blog/image-compressor", destination: "https://convertlinx.com/blog/compress-images-without-losing-quality", permanent: true },
      { source: "/blog/youtube-thumbnail", destination: "https://convertlinx.com/blog/download-youtube-thumbnail-hd-free", permanent: true },
      { source: "/blog/unit-converter", destination: "https://convertlinx.com/blog/free-online-unit-converter-guide", permanent: true },
      { source: "/blog/password-gen", destination: "https://convertlinx.com/blog/how-to-create-strong-password-online", permanent: true },
      { source: "/blog/qr-generator", destination: "https://convertlinx.com/blog/how-to-generate-qr-code-online-free", permanent: true },

      // ===== Blog routes renamed WITHIN pdflinx.com (old slug -> current live slug) =====
      { source: "/blog/pdf-to-word", destination: "/blog/pdf-to-word-accuracy-tips", permanent: true },
      { source: "/blog/word-to-pdf", destination: "/blog/word-to-pdf-best-practices", permanent: true },
      { source: "/blog/image-to-pdf", destination: "/blog/image-to-pdf-quality-guide", permanent: true },
      { source: "/blog/merge-pdf", destination: "/blog/when-to-merge-pdf-files", permanent: true },
      { source: "/blog/split-pdf", destination: "/blog/split-pdf-for-sharing", permanent: true },
      { source: "/blog/compress-pdf", destination: "/blog/compress-pdf-without-losing-quality", permanent: true },
      { source: "/blog/excel-pdf", destination: "/blog/excel-to-pdf-print-layout", permanent: true },
      { source: "/blog/pdf-to-jpg", destination: "/blog/pdf-to-jpg-vs-png", permanent: true },
      { source: "/blog/ppt-to-pdf", destination: "/blog/ppt-to-pdf-fonts-missing", permanent: true },
      { source: "/blog/protect-pdf", destination: "/blog/pdf-password-best-practices", permanent: true },
      { source: "/blog/unlock-pdf", destination: "/blog/forgot-pdf-password-options", permanent: true },
      { source: "/blog/rotate-pdf", destination: "/blog/pdf-pages-upside-down-fix", permanent: true },
      { source: "/blog/sign-pdf", destination: "/blog/digital-vs-electronic-signature-pdf", permanent: true },
      { source: "/blog/ocr-pdf", destination: "/blog/ocr-pdf-accuracy-languages", permanent: true },
      { source: "/blog/edit-pdf", destination: "/blog/edit-pdf-without-word", permanent: true },
      { source: "/blog/add-watermark", destination: "/blog/watermark-pdf-for-freelancers", permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: "/embed/:path*",
        headers: [
          { key: "X-Frame-Options", value: "ALLOWALL" },
          { key: "Content-Security-Policy", value: "frame-ancestors *" },
        ],
      },
      {
        source: "/:path*\\.(js|css|woff|woff2|ttf|otf|eot)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*\\.(png|jpg|jpeg|gif|svg|ico|webp|avif)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=86400",
          },
        ],
      },
      {
        // Everything except /embed/* (those pages are meant to be iframed on other sites)
        source: "/((?!embed/).*)",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
          },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default withBundleAnalyzer(nextConfig);


// export default nextConfig;

























// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   experimental: {
//     optimizeCss: true,
//     browsersListForSwc: true,
//   },
//   compiler: {
//     removeConsole: process.env.NODE_ENV === "production",
//   },

//   images: {
//     formats: ["image/avif", "image/webp"],
//     minimumCacheTTL: 60,
//     deviceSizes: [640, 750, 828, 1080, 1200, 1920],
//     imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
//   },

//   compress: true,
//   poweredByHeader: false,

//   async rewrites() {
//     return [
//       {
//         source: "/api/converted/:path*",
//         destination: `${process.env.NEXT_PUBLIC_BACKEND_URL}/convert/converted/:path*`,
//       },
//       {
//       source: "/converted/:path*",
//       destination: `${process.env.NEXT_PUBLIC_BACKEND_URL}/converted/:path*`,
//       },
//       {
//         source: "/convert/:path*",
//         destination: `${process.env.NEXT_PUBLIC_BACKEND_URL}/convert/:path*`,
//       },
//       {
//         source: "/api/:path((?!convert).*)",
//         destination: `${process.env.NEXT_PUBLIC_BACKEND_URL}/:path*`,
//       },
//     ];
//   },

//   async redirects() {
//     return [
//       // Internal redirects only
//       { source: "/tools/:slug*", destination: "/:slug*", permanent: true },
//       { source: "/excel-to-pdf", destination: "/excel-pdf", permanent: true },
//       { source: "/blog/excel-to-pdf", destination: "/blog/excel-pdf", permanent: true },

//       // ===== Tool Pages migrated to convertlinx.com (same slug) =====
//       { source: "/image-converter", destination: "https://convertlinx.com/image-converter", permanent: true },
//       { source: "/heic-to-jpg", destination: "https://convertlinx.com/heic-to-jpg", permanent: true },
//       { source: "/signature-maker", destination: "https://convertlinx.com/signature-maker", permanent: true },
//       { source: "/image-to-text", destination: "https://convertlinx.com/image-to-text", permanent: true },
//       { source: "/image-compressor", destination: "https://convertlinx.com/image-compressor", permanent: true },
//       { source: "/youtube-thumbnail", destination: "https://convertlinx.com/youtube-thumbnail", permanent: true },
//       { source: "/unit-converter", destination: "https://convertlinx.com/unit-converter", permanent: true },
//       { source: "/password-gen", destination: "https://convertlinx.com/password-gen", permanent: true },
//       { source: "/qr-generator", destination: "https://convertlinx.com/qr-generator", permanent: true },
//       { source: "/image-resizer", destination: "https://convertlinx.com/image-resizer", permanent: true },

//       // ===== Old Blog Pages migrated to convertlinx.com (updated slugs) =====
//       { source: "/blog/heic-to-jpg", destination: "https://convertlinx.com/blog/convert-heic-to-jpg-free-online", permanent: true },
//       { source: "/blog/signature-maker", destination: "https://convertlinx.com/blog/create-digital-signature-online-free", permanent: true },
//       { source: "/blog/image-to-text", destination: "https://convertlinx.com/blog/extract-text-from-image-ocr-free", permanent: true },
//       { source: "/blog/image-compressor", destination: "https://convertlinx.com/blog/compress-images-without-losing-quality", permanent: true },
//       { source: "/blog/youtube-thumbnail", destination: "https://convertlinx.com/blog/download-youtube-thumbnail-hd-free", permanent: true },
//       { source: "/blog/unit-converter", destination: "https://convertlinx.com/blog/free-online-unit-converter-guide", permanent: true },
//       { source: "/blog/password-gen", destination: "https://convertlinx.com/blog/how-to-create-strong-password-online", permanent: true },
//       { source: "/blog/qr-generator", destination: "https://convertlinx.com/blog/how-to-generate-qr-code-online-free", permanent: true },
//     ];
//   },

//   async headers() {
//     return [
//       {
//         source: "/embed/:path*",
//         headers: [
//           { key: "X-Frame-Options", value: "ALLOWALL" },
//           { key: "Content-Security-Policy", value: "frame-ancestors *" },
//         ],
//       },
//       {
//         source: "/:path*\\.(js|css|woff|woff2|ttf|otf|eot)",
//         headers: [
//           {
//             key: "Cache-Control",
//             value: "public, max-age=31536000, immutable",
//           },
//         ],
//       },
//       {
//         source: "/:path*\\.(png|jpg|jpeg|gif|svg|ico|webp|avif)",
//         headers: [
//           {
//             key: "Cache-Control",
//             value: "public, max-age=2592000, stale-while-revalidate=86400",
//           },
//         ],
//       },
//       {
//         source: "/(.*)",
//         headers: [
//           { key: "X-Content-Type-Options", value: "nosniff" },
//           { key: "X-DNS-Prefetch-Control", value: "on" },
//           { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
//         ],
//       },
//     ];
//   },
// };

// export default nextConfig;



























// // /** @type {import('next').NextConfig} */
// // const nextConfig = {
// //   experimental: {
// //     optimizeCss: true,
// //     browsersListForSwc: true,
// //   },
// //   compiler: {
// //     removeConsole: process.env.NODE_ENV === "production",
// //   },

// //   images: {
// //     formats: ["image/avif", "image/webp"],
// //     minimumCacheTTL: 60,
// //     deviceSizes: [640, 750, 828, 1080, 1200, 1920],
// //     imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
// //   },

// //   compress: true,
// //   poweredByHeader: false,

// //   async rewrites() {
// //     return [
// //       {
// //         source: "/api/converted/:path*",
// //         destination: `${process.env.NEXT_PUBLIC_BACKEND_URL}/convert/converted/:path*`,
// //       },
// //       {
// //       source: "/converted/:path*",
// //       destination: `${process.env.NEXT_PUBLIC_BACKEND_URL}/converted/:path*`,
// //       },
// //       {
// //         source: "/convert/:path*",
// //         destination: `${process.env.NEXT_PUBLIC_BACKEND_URL}/convert/:path*`,
// //       },
// //       {
// //         source: "/api/:path((?!convert).*)",
// //         destination: `${process.env.NEXT_PUBLIC_BACKEND_URL}/:path*`,
// //       },
// //     ];
// //   },

// //   async redirects() {
// //     return [
// //       // Internal redirects only
// //       { source: "/tools/:slug*", destination: "/:slug*", permanent: true },
// //       { source: "/excel-to-pdf", destination: "/excel-pdf", permanent: true },
// //       { source: "/blog/excel-to-pdf", destination: "/blog/excel-pdf", permanent: true },
// //     ];
// //   },

// //   async headers() {
// //     return [
// //       {
// //         source: "/embed/:path*",
// //         headers: [
// //           { key: "X-Frame-Options", value: "ALLOWALL" },
// //           { key: "Content-Security-Policy", value: "frame-ancestors *" },
// //         ],
// //       },
// //       {
// //         source: "/:path*\\.(js|css|woff|woff2|ttf|otf|eot)",
// //         headers: [
// //           {
// //             key: "Cache-Control",
// //             value: "public, max-age=31536000, immutable",
// //           },
// //         ],
// //       },
// //       {
// //         source: "/:path*\\.(png|jpg|jpeg|gif|svg|ico|webp|avif)",
// //         headers: [
// //           {
// //             key: "Cache-Control",
// //             value: "public, max-age=2592000, stale-while-revalidate=86400",
// //           },
// //         ],
// //       },
// //       {
// //         source: "/(.*)",
// //         headers: [
// //           { key: "X-Content-Type-Options", value: "nosniff" },
// //           { key: "X-DNS-Prefetch-Control", value: "on" },
// //           { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
// //         ],
// //       },
// //     ];
// //   },
// // };

// // export default nextConfig;












