<script setup lang="ts">
import { computed } from "vue";
import { getMediaSrc, getMediaSrcSet, useGalleryImages } from "~/composables/useMedia";

const { data } = await useGalleryImages();

const featuredImages = computed(() => {
  const all = data.value?.images ?? [];
  const featured = all.filter((img) => img.featuredOnHome);
  return (featured.length >= 8 ? featured : all).slice(0, 8);
});

// Clean 2-col on mobile (zero gaps), balanced 4x3 bento on desktop
const bentoSlotClass = (idx: number) => {
  if (idx === 0) return "md:col-span-2 md:row-span-2";
  if (idx === 6) return "md:col-span-2 md:row-span-1";
  return "";
};
</script>

<template>
  <section id="gallery" class="relative py-24 lg:py-32 bg-[#0B0B0E] border-t border-white/[0.05]">
    <div class="max-w-7xl mx-auto px-6 lg:px-10">
      <!-- Header -->
      <div v-reveal class="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
        <div class="space-y-4">
          <div class="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#D4AF7A]">
            <span>03</span>
            <span class="w-8 h-px bg-[#D4AF7A]/60"></span>
            <span>Selected Works</span>
          </div>
          <h2 class="font-display text-4xl sm:text-5xl font-medium text-[#F5F3EF]">
            Curated Portfolio
          </h2>
        </div>

        <NuxtLink
          to="/gallery"
          class="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] font-semibold text-[#D4AF7A] hover:text-[#E2C293] transition-colors group"
        >
          <span>View Full Archive</span>
          <i class="pi pi-arrow-right text-xs transition-transform duration-300 group-hover:translate-x-1"></i>
        </NuxtLink>
      </div>

      <!-- Gapless 2-col Mobile / 4x3 Bento Desktop -->
      <div class="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] sm:auto-rows-[230px] lg:auto-rows-[240px] gap-4 md:gap-5">
        <NuxtLink
          v-for="(image, idx) in featuredImages"
          :key="image.id"
          to="/gallery"
          class="group relative overflow-hidden rounded-xl bg-[#111114] border border-white/[0.06]"
          :class="bentoSlotClass(idx)"
        >
          <img
            :src="getMediaSrc(image.src, image.provider, idx === 0 || idx === 6 ? 1000 : 640)"
            :srcset="getMediaSrcSet(image.src, image.provider)"
            :sizes="idx === 0 || idx === 6 ? '(max-width: 768px) 50vw, 50vw' : '(max-width: 768px) 50vw, 25vw'"
            :alt="image.alt"
            loading="eager"
            decoding="async"
            class="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-[#08080A]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400"></div>
          <div class="absolute bottom-3.5 left-4 right-4 flex items-center justify-between opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-400">
            <span class="text-[10px] uppercase tracking-[0.22em] text-[#D4AF7A]">
              {{ image.category }}
            </span>
            <i class="pi pi-arrow-up-right text-xs text-[#F5F3EF]"></i>
          </div>
        </NuxtLink>
      </div>

      <!-- Bottom CTA -->
      <div class="mt-14 text-center">
        <NuxtLink
          to="/gallery"
          class="inline-flex items-center gap-3 px-8 py-4 text-xs uppercase tracking-[0.2em] font-semibold border border-[#D4AF7A]/50 text-[#F5F3EF] hover:bg-[#D4AF7A] hover:text-[#08080A] rounded-full transition-all duration-300"
        >
          <span>Explore All Photos</span>
          <i class="pi pi-arrow-right text-xs"></i>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
