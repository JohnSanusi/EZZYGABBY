<script setup lang="ts">
import { computed, ref } from "vue";
import { getMediaBlurSrc, getMediaSrc, useGalleryImages } from "~/composables/useMedia";
import type { GalleryItem } from "~/types/media";

const props = defineProps<{
  images?: GalleryItem[];
}>();

const { data } = props.images
  ? { data: ref({ images: props.images }) }
  : await useGalleryImages();
const activeIndex = ref(0);

const services = [
  {
    number: "01",
    name: "Portrait & Editorial",
    tagline: "Composed for individuals, couples, and creative brands.",
    items: [
      "Individual & Couple Portraits",
      "Personal Brand & Editorial",
      "Lifestyle Sessions",
      "Family Portraits",
      "Executive Headshots",
    ],
  },
  {
    number: "02",
    name: "Weddings & Celebrations",
    tagline: "Full-presence coverage of milestone days and private gatherings.",
    items: [
      "Weddings & Civil Ceremonies",
      "Milestone Birthdays",
      "Graduations",
      "Corporate Galas",
      "Concerts & Private Evenings",
    ],
  },
  {
    number: "03",
    name: "Post-Production & Retouching",
    tagline: "Refined finishing so every delivered frame is print-ready.",
    items: [
      "High-End Retouching",
      "Editorial Color Grading",
      "Background Cleanup",
      "Natural Skin Finishing",
      "Custom Creative Edits",
    ],
  },
];

const previewImages = computed(() => {
  const all = data.value?.images ?? [];
  return [all[1] ?? all[0], all[0], all[3] ?? all[0]].filter(Boolean);
});

const activePreview = computed(
  () => previewImages.value[activeIndex.value] ?? previewImages.value[0] ?? null
);
</script>

<template>
  <section id="services" class="relative py-24 lg:py-32 bg-[#08080A] border-t border-white/[0.05]">
    <div class="max-w-7xl mx-auto px-6 lg:px-10">
      <!-- Header -->
      <div v-reveal class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div class="space-y-4">
          <div class="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#D4AF7A]">
            <span>02</span>
            <span class="w-8 h-px bg-[#D4AF7A]/60"></span>
            <span>Offerings</span>
          </div>
          <h2 class="font-display text-4xl sm:text-5xl font-medium text-[#F5F3EF]">
            Crafted For Every Occasion
          </h2>
        </div>
        <p class="text-sm sm:text-base text-[#9CA3AF] max-w-md font-light">
          Hover or select a discipline to preview the aesthetic and deliverables.
        </p>
      </div>

      <!-- Interactive Split: Index Left / Live Preview Frame Right -->
      <div class="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div class="lg:col-span-7 border-t border-white/[0.08]">
          <div
            v-for="(service, idx) in services"
            :key="service.number"
            @mouseenter="activeIndex = idx"
            @click="activeIndex = idx"
            class="group py-8 lg:py-10 border-b border-white/[0.08] cursor-pointer transition-colors duration-300"
          >
            <div class="flex items-baseline justify-between gap-4 mb-3">
              <div class="flex items-baseline gap-5">
                <span
                  class="font-mono text-xs tracking-widest transition-colors"
                  :class="activeIndex === idx ? 'text-[#D4AF7A]' : 'text-[#6B7280]'"
                >
                  {{ service.number }}
                </span>
                <h3
                  class="font-display text-3xl sm:text-4xl transition-all duration-300"
                  :class="
                    activeIndex === idx
                      ? 'text-[#D4AF7A] italic translate-x-1'
                      : 'text-[#F5F3EF] group-hover:text-[#D4AF7A]'
                  "
                >
                  {{ service.name }}
                </h3>
              </div>

              <i
                class="pi pi-arrow-up-right text-sm transition-all duration-300"
                :class="
                  activeIndex === idx
                    ? 'text-[#D4AF7A] translate-x-0 opacity-100'
                    : 'text-[#6B7280] opacity-40'
                "
              ></i>
            </div>

            <p class="text-sm text-[#9CA3AF] leading-relaxed pl-9 mb-5">
              {{ service.tagline }}
            </p>

            <div class="flex flex-wrap gap-2 pl-9">
              <span
                v-for="item in service.items"
                :key="item"
                class="px-3.5 py-1.5 rounded-full text-[11px] tracking-wide transition-colors"
                :class="
                  activeIndex === idx
                    ? 'bg-[#D4AF7A]/15 text-[#F5F3EF] border border-[#D4AF7A]/40'
                    : 'bg-[#111114] text-[#9CA3AF] border border-white/[0.07]'
                "
              >
                {{ item }}
              </span>
            </div>
          </div>
        </div>

        <!-- Pinned Live Preview Frame -->
        <div class="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
          <div class="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#111114] border border-white/[0.08] shadow-2xl">
            <div
              v-for="(img, idx) in previewImages"
              :key="`${idx}-${img?.id}`"
              class="absolute inset-0 transition-all duration-700 ease-out"
              :class="
                idx === activeIndex
                  ? 'opacity-100 scale-100 z-10'
                  : 'opacity-0 scale-105 z-0 pointer-events-none'
              "
            >
              <div
                v-if="img && getMediaBlurSrc(img.src, img.provider)"
                class="absolute inset-0 bg-cover bg-center"
                :style="{ backgroundImage: `url(${getMediaBlurSrc(img.src, img.provider)})` }"
              ></div>
              <img
                v-if="img"
                :src="getMediaSrc(img.src, img.provider, 720)"
                :alt="img.alt"
                loading="lazy"
                decoding="async"
                class="relative w-full h-full object-cover object-top"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-[#08080A]/85 via-transparent to-transparent"></div>
            </div>

            <div v-if="activePreview" class="absolute bottom-6 left-6 right-6 z-20 flex items-end justify-between">
              <div>
                <p class="text-[10px] uppercase tracking-[0.25em] text-[#D4AF7A]">
                  {{ services[activeIndex]?.number }} · Discipline
                </p>
                <p class="font-display text-2xl text-[#F5F3EF]">
                  {{ services[activeIndex]?.name }}
                </p>
              </div>
              <a
                href="#book"
                class="px-4 py-2 rounded-full text-[10px] uppercase tracking-[0.2em] bg-[#D4AF7A] text-[#08080A] font-semibold hover:bg-[#E2C293] transition-colors"
              >
                Inquire
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
