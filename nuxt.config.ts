import tailwindcss from "@tailwindcss/vite";

/**
 * Root Nuxt 4 configuration for ReplicateKit.
 *
 * Uses the Nuxt 4 `app/` directory convention, Tailwind CSS v4 via `@tailwindcss/vite`,
 * Pinia via `@pinia/nuxt` for SSR-safe state management, and runtime configuration
 * for the external catalog/authentication API.
 */
export default defineNuxtConfig({
   compatibilityDate: "2025-07-15",

   devtools: { enabled: true },

   modules: ["@pinia/nuxt"],

   dir: {
      layouts: "views/layouts",
   },

   components: [
      {
         path: "~/views/components",
      },
   ],

   css: ["~/assets/css/main.css"],

   vite: {
      plugins: [tailwindcss()],
   },

   runtimeConfig: {
      public: {
         /**
          * Base URL for the backend REST API.
          * Overridable at runtime using the `NUXT_PUBLIC_API_URL` environment variable.
          */
         apiUrl: "https://zullkit-backend.belajarkoding.com",
      },
   },

   app: {
      head: {
         htmlAttrs: {
            lang: "en",
         },
         title: "ReplicateKit — Design Better & Faster",
         meta: [
            { charset: "utf-8" },
            { name: "viewport", content: "width=device-width, initial-scale=1" },
            {
               name: "description",
               content:
                  "Accelerate your work with ready-to-use UI kit design projects built with Nuxt and Tailwind CSS.",
            },
         ],
         link: [
            { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
            { rel: "preconnect", href: "https://fonts.googleapis.com" },
            { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
            {
               rel: "stylesheet",
               href: "https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap",
            },
         ],
      },
   },

   typescript: {
      strict: true,
      typeCheck: false,
   },
});
