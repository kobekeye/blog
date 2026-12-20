import { defineConfig, fontProviders } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

export default defineConfig({
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Roboto",
      cssVariable: "--font-roboto",
    },
    {
      provider: fontProviders.fontsource(),
      name: "Inter",
      cssVariable: "--font-inter",
    },
    {
      provider: fontProviders.fontsource(),
      name: "Arimo",
      cssVariable: "--font-arimo",
      weights: ["400 700"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Open Sans",
      cssVariable: "--font-opensans",
      weights: ["300 800"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Noto Sans TC",
      cssVariable: "--font-notosanstc",
      weights: ["300 800"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Allura",
      cssVariable: "--font-allura",
      weights: ["400"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "EB Garamond",
      cssVariable: "--font-ebgaramond",
      weights: ["400 700"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "EB Garamond",
      cssVariable: "--font-ebgaramond",
      weights: ["400 700"],
    },
  ],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  },
});