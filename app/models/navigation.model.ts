/**
 * Single navigation destination rendered in the top application bar.
 */
export interface NavigationItem {
   readonly label: string;
   readonly to: string;
}

/**
 * Immutable primary navigation items for the site header.
 */
export const PRIMARY_NAVIGATION_ITEMS: readonly NavigationItem[] = Object.freeze([
   { label: "Home", to: "/" },
   { label: "Categories", to: "/categories" },
   { label: "Pricing", to: "/pricing" },
   { label: "Study Case", to: "/study-case" },
]);
