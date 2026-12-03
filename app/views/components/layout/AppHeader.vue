<script setup lang="ts">
import { useHeaderViewModel } from "~/viewmodels/header.viewmodel";

/**
 * Top-level sticky application header binding `useHeaderViewModel` to pure header subcomponents.
 */
const {
   navigationItems,
   isScrolled,
   isUserMenuOpen,
   isMobileMenuOpen,
   isAuthenticated,
   userSummary,
   toggleUserMenu,
   closeUserMenu,
   toggleMobileMenu,
   closeMobileMenu,
   logout,
} = useHeaderViewModel();
</script>

<template>
   <header class="rk-header" :class="{ 'rk-header--scrolled': isScrolled }">
      <nav class="bg-white/75 px-2 py-2.5 sm:px-4" aria-label="Main Navigation">
         <div class="container mx-auto my-2 flex flex-wrap items-center justify-between">
            <LayoutAppLogo />

            <LayoutUserMenu
               v-if="isAuthenticated && userSummary"
               :user="userSummary"
               :is-dropdown-open="isUserMenuOpen"
               :is-mobile-open="isMobileMenuOpen"
               @toggle-dropdown="toggleUserMenu"
               @close-dropdown="closeUserMenu"
               @toggle-mobile-menu="toggleMobileMenu"
               @logout="logout"
            />
            <LayoutAuthActions
               v-else
               :is-mobile-open="isMobileMenuOpen"
               @toggle-mobile-menu="toggleMobileMenu"
            />

            <LayoutAppNavigation
               :items="navigationItems"
               :is-mobile-open="isMobileMenuOpen"
               @navigate="closeMobileMenu"
            />
         </div>
      </nav>
   </header>
</template>
