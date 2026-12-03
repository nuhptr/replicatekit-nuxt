<script setup lang="ts">
/**
 * Default Nuxt page layout wrapping every route with the sticky `LayoutAppHeader`.
 */
</script>

<template>
   <div class="no-scrollbar min-h-screen bg-white">
      <LayoutAppHeader />
      <slot />
   </div>
</template>
