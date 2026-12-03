<script setup lang="ts">
import { useLoginViewModel } from "~/viewmodels/auth.viewmodel";

/**
 * Sign In route (`/login`) binding `useLoginViewModel` to `AuthLoginForm`.
 */
useSeoMeta({
   title: "Sign In — ReplicateKit",
   description: "Sign in to access your ReplicateKit design kits and subscriptions.",
});

const { form, isSubmitting, errorMessage, clearError, submitLogin } = useLoginViewModel();
</script>

<template>
   <main class="relative overflow-hidden bg-white">
      <div class="mx-auto max-w-7xl">
         <div class="flex min-h-screen w-full flex-col items-center pt-6 sm:justify-center sm:pt-0">
            <div class="mx-auto w-full p-5 sm:max-w-md">
               <h1
                  class="mb-20 text-center text-5xl leading-tight font-bold tracking-tight text-gray-900"
               >
                  Hi, let's check new design kit
               </h1>

               <AuthLoginForm
                  v-model:email="form.email"
                  v-model:password="form.password"
                  :is-submitting="isSubmitting"
                  :error-message="errorMessage"
                  @clear-error="clearError"
                  @submit="submitLogin"
               />
            </div>

            <div class="mx-auto mt-12 w-full sm:max-w-2xl">
               <img
                  src="~/assets/img/brand-logo.svg"
                  alt="Partner brand logos"
                  class="w-full px-10 md:px-0"
               />
            </div>
         </div>
      </div>
   </main>
</template>
