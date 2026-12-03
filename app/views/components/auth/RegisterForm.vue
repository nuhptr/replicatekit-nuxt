<script setup lang="ts">
/**
 * Accessible Sign Up form component bound to `useRegisterViewModel`.
 *
 * Uses semantic `<form method="POST">`, proper `autocomplete` attributes (`name`,
 * `email`, `new-password`), `aria-live` error feedback, and an accessible password toggle.
 */
defineProps<{
   /** Full name input value. */
   name: string;
   /** Email input value. */
   email: string;
   /** Password input value. */
   password: string;
   /** True while the registration request is in flight. */
   isSubmitting: boolean;
   /** Validation or API error message to announce. */
   errorMessage: string | null;
}>();

const emit = defineEmits<{
   "update:name": [value: string];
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
         <label class="mb-1 block text-sm font-medium text-gray-800" for="register-name">
            Name <span aria-hidden="true" class="text-red-500">*</span>
         </label>
         <input
            id="register-name"
            :value="name"
            name="name"
            type="text"
            autocomplete="name"
            enterkeyhint="next"
            required
            placeholder="Type your full name"
            class="rk-input"
            @input="
               emit('update:name', ($event.target as HTMLInputElement).value);
               emit('clearError');
            "
         />
      </div>

      <div>
         <label class="mb-1 block text-sm font-medium text-gray-800" for="register-email">
            Email Address <span aria-hidden="true" class="text-red-500">*</span>
         </label>
         <input
            id="register-email"
            :value="email"
            name="email"
            type="email"
            autocomplete="email"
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
            <label class="block text-sm font-medium text-gray-800" for="register-password">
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
            id="register-password"
            :value="password"
            name="password"
            :type="showPassword ? 'text' : 'password'"
            autocomplete="new-password"
            enterkeyhint="done"
            minlength="6"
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
            {{ isSubmitting ? "Creating Account..." : "Continue Sign Up" }}
         </button>

         <NuxtLink to="/login" class="rk-btn rk-btn-secondary mt-2 w-full md:text-lg">
            Sign In
         </NuxtLink>
      </div>
   </form>
</template>
