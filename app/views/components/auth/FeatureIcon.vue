<script setup lang="ts">
import type { AuthFeatureHighlight } from "~/models/auth.model";

/**
 * Renders the circular brand SVG icon matching a feature highlight key (OCP).
 */
defineProps<{
   /** Visual icon variant to render. */
   name: AuthFeatureHighlight["icon"];
}>();
</script>

<template>
   <svg
      v-if="name === 'layer'"
      width="45"
      height="45"
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="inline align-middle"
      aria-hidden="true"
   >
      <circle cx="30" cy="30" r="30" fill="#642DFB" />
      <path
         d="M20 35L30 40L40 35"
         stroke="white"
         stroke-width="2"
         stroke-linecap="round"
         stroke-linejoin="round"
      />
      <path
         d="M20 30L30 35L40 30"
         stroke="white"
         stroke-width="2"
         stroke-linecap="round"
         stroke-linejoin="round"
      />
      <path
         d="M30 20L20 25L30 30L40 25L30 20Z"
         stroke="white"
         stroke-width="2"
         stroke-linecap="round"
         stroke-linejoin="round"
      />
   </svg>

   <svg
      v-else-if="name === 'badge'"
      width="45"
      height="45"
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="inline align-middle"
      aria-hidden="true"
   >
      <circle cx="30" cy="30" r="30" fill="#1BA37A" />
      <path
         d="M30 33C33.866 33 37 29.866 37 26C37 22.134 33.866 19 30 19C26.134 19 23 22.134 23 26C23 29.866 26.134 33 30 33Z"
         stroke="white"
         stroke-width="2"
         stroke-linecap="round"
         stroke-linejoin="round"
      />
      <path
         d="M26.21 31.89L25 41L30 38L35 41L33.79 31.88"
         stroke="white"
         stroke-width="2"
         stroke-linecap="round"
         stroke-linejoin="round"
      />
   </svg>

   <svg
      v-else
      width="45"
      height="45"
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="inline align-middle"
      aria-hidden="true"
   >
      <circle cx="30" cy="30" r="30" fill="#FF6D90" />
      <path
         d="M40 21H34C32.9391 21 31.9217 21.4214 31.1716 22.1716C30.4214 22.9217 30 23.9391 30 25V39C30 38.2044 30.3161 37.4413 30.8787 36.8787C31.4413 36.3161 32.2044 36 33 36H40V21Z"
         stroke="white"
         stroke-width="2"
         stroke-linecap="round"
         stroke-linejoin="round"
      />
      <path
         d="M20 21H26C27.0609 21 28.0783 21.4214 28.8284 22.1716C29.5786 22.9217 30 23.9391 30 25V39C30 38.2044 29.6839 37.4413 29.1213 36.8787C28.5587 36.3161 27.7956 36 27 36H20V21Z"
         stroke="white"
         stroke-width="2"
         stroke-linecap="round"
         stroke-linejoin="round"
      />
   </svg>
</template>
