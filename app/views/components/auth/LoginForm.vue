<script setup lang="ts">
/**
 * Accessible Sign In form component bound to `useLoginViewModel`.
 *
 * Follows modern form best practices: semantic `<form method="POST">`,
 * proper `autocomplete` hints, `enterkeyhint`, accessible error announcements,
 * and a password visibility toggle.
 */
defineProps<{
   /** Current email input value. */
   email: string;
   /** Current password input value. */
   password: string;
   /** True while the login request is in flight. */
   isSubmitting: boolean;
   /** Validation or API error message to announce. */
   errorMessage: string | null;
}>();

const emit = defineEmits<{
   "update:email": [value: string];
   "update:password": [value: string];
   clearError: [];
   submit: [];
}>();

/** Local UI state toggling password unmasking. */
const showPassword = ref(false);

/** Toggles password visibility between masked and plain text. */
function togglePasswordVisibility(): void {
   showPassword.value = !showPassword.value;
}
</script>

<template>
   <form method="POST" class="space-y-4" @submit.prevent="emit('submit')">
      <div
         v-if="errorMessage"
         role="alert"
         aria-live="polite"
         class="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
      >
         {{ errorMessage }}
      </div>

      <div>
         <label class="mb-1 block text-sm font-medium text-gray-800" for="login-email">
            Email Address <span aria-hidden="true" class="text-red-500">*</span>
         </label>
         <input
            id="login-email"
            :value="email"
            name="email"
            type="email"
            autocomplete="username"
            autocorrect="off"
            autocapitalize="none"
            spellcheck="false"
            enterkeyhint="next"
            required
            placeholder="Type your email"
            class="rk-input"
            @input="
               emit('update:email', ($event.target as HTMLInputElement).value);
               emit('clearError');
            "
         />
      </div>

      <div>
         <div class="mb-1 flex items-center justify-between">
            <label class="block text-sm font-medium text-gray-800" for="login-password">
               Password <span aria-hidden="true" class="text-red-500">*</span>
            </label>
            <button
               type="button"
               class="text-xs font-medium text-indigo-600 hover:underline"
               :aria-pressed="showPassword"
               @click="togglePasswordVisibility"
            >
               {{ showPassword ? "Hide" : "Show" }}
            </button>
         </div>
         <input
            id="login-password"
            :value="password"
            name="password"
            :type="showPassword ? 'text' : 'password'"
            autocomplete="current-password"
            enterkeyhint="done"
            required
            placeholder="Type your password"
            class="rk-input"
            @input="
               emit('update:password', ($event.target as HTMLInputElement).value);
               emit('clearError');
            "
         />
      </div>

      <div class="pt-2">
         <button
            type="submit"
            :disabled="isSubmitting"
            class="rk-btn rk-btn-primary w-full md:text-lg"
         >
            {{ isSubmitting ? "Signing In..." : "Sign In" }}
         </button>

         <NuxtLink to="/register" class="rk-btn rk-btn-secondary mt-2 w-full md:text-lg">
            Create New Account
         </NuxtLink>
      </div>
   </form>
</template>
