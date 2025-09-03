// https://nuxt.com/docs/api/configuration/nuxt-config
import { defineNuxtConfig } from "nuxt/config";

export default defineNuxtConfig({
  srcDir: "src",
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: [
    ["@pinia/nuxt", { autoImports: ["defineStore", "storeToRefs"] }],
    "@nuxtjs/tailwindcss",
  ],
  typescript: {
    strict: true,
    typeCheck: true,
    shim: false,
  },
  css: ["@/assets/tailwind.css", "bootstrap-icons/font/bootstrap-icons.css"],
  pinia: {
    autoImports: ["defineStore", "storeToRefs"],
  },
  runtimeConfig: {
    public: {
      apiBase: process.env.API_BASE_URL,
    },
  },
});
