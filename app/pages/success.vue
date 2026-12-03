<script setup lang="ts">
/**
 * Payment confirmation route (`/success`) displayed after a completed subscription checkout.
 */
useSeoMeta({
   title: "Payment Success — ReplicateKit",
   description: "Your ReplicateKit subscription payment was successful.",
});
</script>

<template>
   <main class="relative overflow-hidden bg-white">
      <div class="mx-auto max-w-7xl">
         <div class="flex min-h-screen w-full flex-col items-center pt-6 sm:justify-center sm:pt-0">
            <div class="mx-auto w-full p-5 sm:max-w-md">
               <img
                  src="~/assets/img/success-illustration.svg"
                  alt="Payment success illustration"
                  class="mx-auto mb-10 w-full max-w-md"
               />
               <h1 class="mb-2 text-center text-2xl font-bold text-gray-900">Payment Success</h1>
               <p class="mb-5 text-center text-lg text-gray-500">
                  Ready to explore our high quality design?
               </p>
            </div>

            <NuxtLink
               to="/"
               :replace="true"
               class="rk-btn rk-btn-primary hover:shadow-md md:text-lg"
            >
               Explore Now
            </NuxtLink>
         </div>
      </div>
   </main>
</template>
