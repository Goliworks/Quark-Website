// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

// https://astro.build/config
export default defineConfig({
  site: "https://getquark.org",
  integrations: [
    starlight({
      title: "Quark",
      logo: {
        light: "./src/assets/quark-logo-black.svg",
        dark: "./src/assets/quark-logo-white.svg",
        replacesTitle: true,
      },
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/Goliworks/Quark",
        },
      ],
      sidebar: [
        {
          label: "Getting started",
          items: [
            "getting-started/introduction",
            "getting-started/installation",
            "getting-started/quick-start",
          ],
        },
        {
          label: "Guides",
          // autogenerate: { directory: "reference" },
          items: [
            "guides/configuration",
            "guides/reverse-proxy",
            "guides/load-balancing",
            "guides/static-file-serving",
            "guides/redirections",
            "guides/tls-https",
            "guides/http-headers",
          ],
        },
        {
          label: "Configuration",
          items: [
            { label: "Global", slug: "configuration/global" },
            { label: "Servers", slug: "configuration/servers" },
            { label: "Services", slug: "configuration/services" },
            { label: "Locations", slug: "configuration/locations" },
            { label: "File servers", slug: "configuration/file-servers" },
            { label: "Redirections", slug: "configuration/redirections" },
            { label: "Load Balancers", slug: "configuration/load-balancers" },
            { label: "Headers", slug: "configuration/headers" },
          ],
        },
        {
          label: "Extra topics",
          items: [
            { label: "Docker deployment", slug: "extra-topics/docker-deployment" },
            { label: "Building from source", slug: "extra-topics/build-quark" },
          ],
        },
      ],
      customCss: ["./src/styles/theme.css"],
      components: {
        Footer: "./src/components/footer.astro",
      },
      favicon: '/favicon-light.svg',
      head: [
        {
          tag: 'link',
          attrs: {
            rel: 'icon',
            href: '/favicon-light.svg',
            media: '(prefers-color-scheme: light)',
          },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'icon',
            href: '/favicon-dark.svg',
            media: '(prefers-color-scheme: dark)',
          },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image', content: 'https://getquark.org/quark-banner.png' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:width', content: '1000' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:height', content: '417' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:alt', content: 'Quark, a reverse proxy and web server' },
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:image', content: 'https://getquark.org/quark-banner.png' },
        },
      ],
    }),
  ],
});
