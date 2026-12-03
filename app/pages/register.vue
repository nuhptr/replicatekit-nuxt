<script setup lang="ts">
import { useRegisterViewModel } from "~/viewmodels/auth.viewmodel";

/**
 * Sign Up route (`/register`) binding `useRegisterViewModel` to `AuthFeatureHighlights` and `AuthRegisterForm`.
 */
useSeoMeta({
   title: "Sign Up — ReplicateKit",
   description: "Create a ReplicateKit account to unlock pro UI kits and design systems.",
});

const { featureHighlights, form, isSubmitting, errorMessage, clearError, submitRegister } =
   useRegisterViewModel();
</script>

<template>
   <main class="relative overflow-hidden bg-white">
      <div class="mx-auto">
         <div class="flex min-h-screen w-full flex-col items-center pt-6 sm:justify-center sm:pt-0">
            <div class="mx-auto w-full p-5 md:max-w-4xl">
               <h1 class="mb-10 text-center text-5xl font-bold text-gray-900">
                  Join &amp; Get Our <br class="lg:mb-2" />
                  Pro Benefits
               </h1>
            </div>

            <div class="mx-auto w-full p-5 md:max-w-4xl">
               <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div class="order-2 mx-auto md:order-1 md:mx-0">
                     <AuthFeatureHighlights :highlights="featureHighlights" />
                  </div>

                  <div class="order-1 md:order-2">
                     <AuthRegisterForm
                        v-model:name="form.name"
                        v-model:email="form.email"
                        v-model:password="form.password"
                        :is-submitting="isSubmitting"
                        :error-message="errorMessage"
                        @clear-error="clearError"
                        @submit="submitRegister"
                     />
                  </div>
               </div>
            </div>
         </div>
      </div>
   </main>
</template>
