<script setup lang="ts">
/**
 * Landing hero section introducing ReplicateKit with a primary CTA scrolling to `#categories`.
 */
</script>

<template>
   <section class="relative bg-white">
      <div class="mx-auto flex max-w-7xl flex-col items-center justify-center lg:flex-row">
         <div
            class="bg-white px-5 pb-8 md:pb-16 lg:w-full lg:max-w-xl lg:pb-20 lg:pl-16 xl:pb-28 xl:pl-20"
         >
            <div class="mx-auto mt-10 max-w-7xl sm:mt-12 md:mt-16 lg:mt-20 xl:mt-36">
               <div class="text-center lg:text-left">
                  <h1
                     class="text-3xl leading-snug! font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl"
                  >
                     Design Better &amp; <br />
                     Faster Than Before.
                  </h1>
                  <p
                     class="mt-3 text-base text-gray-500 sm:mx-auto sm:mt-5 sm:max-w-xl sm:text-lg md:mt-5 md:text-xl lg:mx-0"
                  >
                     Accelerate your work with our millions <br class="block lg:mb-1" />
                     of ready-to-use design projects.
                  </p>
                  <div class="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                     <div class="rounded-full">
                        <a
                           href="#categories"
                           class="rk-btn rk-btn-primary w-full hover:shadow-md md:text-lg"
                        >
                           Browse Now
                        </a>
                     </div>
                  </div>
               </div>
            </div>
         </div>

         <div class="lg:inset-y-0 lg:right-0 lg:w-1/2">
            <img
               class="w-full lg:mt-8"
               src="~/assets/img/hero-image.png"
               alt="Design kit workspace showcase"
            />
         </div>
      </div>
   </section>
</template>
