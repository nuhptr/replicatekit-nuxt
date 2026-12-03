import { PRIMARY_NAVIGATION_ITEMS, type NavigationItem } from "~/models/navigation.model";
import { useAuthStore } from "~/stores/auth.store";

/** Scroll offset in pixels after which the sticky header activates its backdrop blur. */
const HEADER_BLUR_THRESHOLD_PX = 50;

/**
 * ViewModel for the global application header.
 *
 * Manages sticky glassmorphism scroll state, responsive mobile menu visibility,
 * user profile dropdown state, and sign-out orchestration.
 */
export function useHeaderViewModel() {
   const authStore = useAuthStore();

   /** Primary header navigation links sourced from the immutable navigation model. */
   const navigationItems: readonly NavigationItem[] = PRIMARY_NAVIGATION_ITEMS;

   /** Tracks whether the viewport has scrolled past the blur activation threshold. */
   const isScrolled = ref(false);

   /** Tracks whether the user profile dropdown menu is currently open. */
   const isUserMenuOpen = ref(false);

   /** Tracks whether the collapsible mobile navigation menu is currently open. */
   const isMobileMenuOpen = ref(false);

   /** Reactive authentication flags derived from the Pinia auth store. */
   const isAuthenticated = computed(() => authStore.isAuthenticated);
   const userSummary = computed(() => authStore.menuSummary);

   /** Updates the sticky header blur flag based on vertical scroll position. */
   function handleScroll(): void {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      isScrolled.value = scrollY > HEADER_BLUR_THRESHOLD_PX;
   }

   /** Toggles the user account dropdown menu. */
   function toggleUserMenu(): void {
      isUserMenuOpen.value = !isUserMenuOpen.value;
   }

   /** Closes the user account dropdown menu. */
   function closeUserMenu(): void {
      isUserMenuOpen.value = false;
   }

   /** Toggles the mobile navigation drawer. */
   function toggleMobileMenu(): void {
      isMobileMenuOpen.value = !isMobileMenuOpen.value;
   }

   /** Closes the mobile navigation drawer after navigating to a link. */
   function closeMobileMenu(): void {
      isMobileMenuOpen.value = false;
   }

   /** Signs out the active user, closes open menus, and navigates to `/login`. */
   async function logout(): Promise<void> {
      authStore.clearSession();
      closeUserMenu();
      closeMobileMenu();
      await navigateTo("/login");
   }

   onMounted(() => {
      handleScroll();
      window.addEventListener("scroll", handleScroll, { passive: true });
      void authStore.fetchUser();
   });

   onBeforeUnmount(() => {
      window.removeEventListener("scroll", handleScroll);
   });

   return {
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
   };
}
