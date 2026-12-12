import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/*": ["./resources/**/*"],
  },
  experimental: {
    staleTimes: {
      dynamic: 0,
      static: 31_536_000,
    },
  },
  async redirects() {
    return [
      {
        source: "/favicon.ico",
        destination: "/icon",
        permanent: false,
      },
      {
        source: "/en",
        destination: "/",
        permanent: false,
      },
      {
        source: "/en/:path*",
        destination: "/:path*",
        permanent: false,
      },
      {
        source: "/ru",
        destination: "/",
        permanent: false,
      },
      {
        source: "/ru/:path*",
        destination: "/:path*",
        permanent: false,
      },
      {
        source: "/conspect/computer-science/core/:path*",
        destination: "/conspect/computer-science/intro/:path*",
        permanent: true,
      },
      {
        source: "/conspect/computer-science/algorithms/algorithms/:path*",
        destination: "/conspect/computer-science/algorithms/intro/:path*",
        permanent: true,
      },
      {
        source: "/conspect/backend/core/:path*",
        destination: "/conspect/backend/nodejs/core/:path*",
        permanent: true,
      },
      {
        source: "/conspect/backend/modules/:path*",
        destination: "/conspect/backend/nodejs/modules/:path*",
        permanent: true,
      },
      {
        source: "/conspect/backend/http/:path*",
        destination: "/conspect/backend/nodejs/http/:path*",
        permanent: true,
      },
      {
        source: "/conspect/backend/additional/:path*",
        destination: "/conspect/backend/nodejs/additional/:path*",
        permanent: true,
      },
      {
        source: "/interviews/databases",
        destination: "/interviews/databases/sql",
        permanent: true,
      },
      {
        source: "/interviews/backend/backend-languages",
        destination: "/interviews/backend/go",
        permanent: true,
      },
      {
        source: "/interviews/backend/backend-languages/:path*",
        destination: "/interviews/backend/go/:path*",
        permanent: true,
      },
      {
        source: "/conspect/frontend/vue-nuxt",
        destination: "/conspect/frontend/vue",
        permanent: true,
      },
      {
        source: "/conspect/frontend/vue-nuxt/core/:path*",
        destination: "/conspect/frontend/vue/core/:path*",
        permanent: true,
      },
      {
        source: "/conspect/frontend/vue-nuxt/vue-ssr/:path*",
        destination: "/conspect/frontend/vue/vue-ssr/:path*",
        permanent: true,
      },
      {
        source: "/conspect/frontend/vue-nuxt/ecosystem/:path*",
        destination: "/conspect/frontend/vue/ecosystem/:path*",
        permanent: true,
      },
      {
        source: "/conspect/frontend/vue-nuxt/interview/:path*",
        destination: "/conspect/frontend/vue/interview/:path*",
        permanent: true,
      },
      {
        source: "/conspect/frontend/vue-nuxt/nuxt-core/:path*",
        destination: "/conspect/frontend/nuxt/core/:path*",
        permanent: true,
      },
      {
        source: "/conspect/frontend/vue-nuxt/nuxt-data/:path*",
        destination: "/conspect/frontend/nuxt/data/:path*",
        permanent: true,
      },
      {
        source: "/conspect/frontend/vue-nuxt/nuxt-additional/:path*",
        destination: "/conspect/frontend/nuxt/additional/:path*",
        permanent: true,
      },
      {
        source: "/conspect/frontend/vue-nuxt/nuxt-interview/:path*",
        destination: "/conspect/frontend/nuxt/interview/:path*",
        permanent: true,
      },
      {
        source: "/conspect/frontend/vue-nuxt/angular-hub",
        destination: "/conspect/frontend/angular",
        permanent: true,
      },
      {
        source: "/conspect/frontend/vue-nuxt/angular-hub/:path*",
        destination: "/conspect/frontend/angular/:path*",
        permanent: true,
      },
      {
        source: "/conspect/frontend/vue-nuxt/angular-core/:path*",
        destination: "/conspect/frontend/angular/core/:path*",
        permanent: true,
      },
      {
        source: "/conspect/frontend/vue-nuxt/angular-platform/:path*",
        destination: "/conspect/frontend/angular/platform/:path*",
        permanent: true,
      },
      {
        source: "/conspect/frontend/vue-nuxt/angular-ecosystem/:path*",
        destination: "/conspect/frontend/angular/ecosystem/:path*",
        permanent: true,
      },
      {
        source: "/conspect/frontend/vue-nuxt/angular-interview/:path*",
        destination: "/conspect/frontend/angular/interview/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
