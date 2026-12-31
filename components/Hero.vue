<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import {
  getMediaBlurSrc,
  getMediaSrc,
  getMediaSrcSet,
  useHeroSlides,
} from "~/composables/useMedia";

const { data } = await useHeroSlides();
const slides = computed(() => data.value?.slides ?? []);
const activeIndex = ref(0);

const activeSlide = computed(() => slides.value[activeIndex.value] ?? null);

const firstSlide = computed(() => slides.value[0] ?? null);
const preloadHref = computed(() =>
  firstSlide.value
    ? getMediaSrc(firstSlide.value.src, firstSlide.value.provider, 1080)
    : undefined
);
const preloadSrcSet = computed(() =>
  firstSlide.value
    ? getMediaSrcSet(firstSlide.value.src, firstSlide.value.provider)
    : undefined
);

useHead({
  link: computed(() =>
    preloadHref.value
      ? [
          {
            rel: "preload",
            as: "image",
            href: preloadHref.value,
            imagesrcset: preloadSrcSet.value,
            imagesizes: "100vw",
          },
        ]
      : []
  ),
});

let timer: ReturnType<typeof setInterval> | null = null;

const setSlide = (idx: number) => {
  activeIndex.value = idx;
  restartTimer();
};

const nextSlide = () => {
  if (slides.value.length <= 1) return;
  activeIndex.value = (activeIndex.value + 1) % slides.value.length;
};

const restartTimer = () => {
  if (timer) clearInterval(timer);
  if (slides.value.length > 1) {
    timer = setInterval(nextSlide, 6000);
  }
};

onMounted(() => {
  restartTimer();
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});
</script>

<template>
  <section
    id="hero"
    class="relative min-h-screen w-full flex flex-col justify-end bg-[#08080A] overflow-hidden"
  >
    <!-- Full-Bleed Cinematic Slide Background -->
    <div
      v-for="(slide, idx) in slides"
      :key="slide.id"
      class="absolute inset-0 transition-all duration-1000 ease-out"
      :class="
        idx === activeIndex
          ? 'opacity-100 scale-100 z-0'
          : 'opacity-0 scale-105 z-0 pointer-events-none'
      "
    >
      <div
        v-if="getMediaBlurSrc(slide.src, slide.provider)"
        class="absolute inset-0 bg-cover bg-center"
        :style="{ backgroundImage: `url(${getMediaBlurSrc(slide.src, slide.provider)})` }"
      ></div>
      <img
        :src="getMediaSrc(slide.src, slide.provider, 1080)"
        :srcset="getMediaSrcSet(slide.src, slide.provider)"
        sizes="100vw"
        :alt="slide.alt"
        :fetchpriority="idx === 0 ? 'high' : 'low'"
        :loading="idx === 0 ? 'eager' : 'lazy'"
        decoding="async"
        class="relative w-full h-full object-cover object-top"
      />
      <!-- Darkroom Vignette -->
      <div class="absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/45 to-[#08080A]/65"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-[#08080A]/80 via-[#08080A]/25 to-transparent"></div>
    </div>

    <!-- Editorial Foreground -->
    <div class="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-10 pt-36 pb-10 sm:pb-14">
      <div class="grid lg:grid-cols-12 gap-10 items-end">
        <!-- Left Headline & CTAs -->
        <div class="lg:col-span-7 space-y-6">
          <div class="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#D4AF7A]">
            <span class="w-8 h-px bg-[#D4AF7A]/80"></span>
            <span>London · Visual Archive</span>
          </div>

          <h1 class="font-display text-5xl sm:text-7xl lg:text-[5.25rem] font-medium leading-[0.98] tracking-tight text-[#F5F3EF]">
            Time Fades,
            <span class="block italic font-normal text-[#D4AF7A] mt-1">
              The Frame Remains.
            </span>
          </h1>

          <p class="text-sm sm:text-base text-[#D1D5DB] leading-relaxed max-w-md font-light">
            Unscripted emotion, sculpted light, and quiet elegance. Weddings, portraits, and celebrations composed to endure.
          </p>

          <div class="flex flex-wrap items-center gap-4 pt-2">
            <NuxtLink
              to="/gallery"
              class="px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold bg-[#D4AF7A] text-[#08080A] hover:bg-[#E2C293] rounded-full transition-all duration-300 shadow-[0_10px_30px_rgba(212,175,122,0.25)]"
            >
              Explore Archive
            </NuxtLink>

            <a
              href="#book"
              class="px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-medium text-[#F5F3EF] bg-white/[0.06] backdrop-blur-md border border-white/20 hover:border-[#D4AF7A]/70 rounded-full transition-colors duration-300"
            >
              Reserve Session
            </a>
          </div>
        </div>

        <!-- Right Interactive Thumbnail Strip -->
        <div class="lg:col-span-5 lg:justify-self-end w-full max-w-md space-y-4">
          <div v-if="activeSlide" class="flex items-end justify-between border-b border-white/15 pb-3">
            <div>
              <p class="text-[10px] uppercase tracking-[0.25em] text-[#D4AF7A]">
                Featured Series
              </p>
              <p class="font-display text-2xl text-[#F5F3EF]">
                {{ activeSlide.title }}
              </p>
            </div>
            <span class="font-mono text-xs tracking-widest text-[#D1D5DB]">
              {{ String(activeIndex + 1).padStart(2, "0") }} /
              {{ String(slides.length).padStart(2, "0") }}
            </span>
          </div>

          <div v-if="slides.length > 1" class="grid grid-cols-5 gap-2">
            <button
              v-for="(slide, idx) in slides"
              :key="slide.id"
              type="button"
              :aria-label="`Show slide ${idx + 1}: ${slide.title}`"
              @click="setSlide(idx)"
              class="group relative aspect-[3/4] rounded-md overflow-hidden border transition-all duration-300 cursor-pointer"
              :class="
                idx === activeIndex
                  ? 'border-[#D4AF7A] ring-1 ring-[#D4AF7A] opacity-100'
                  : 'border-white/15 opacity-55 hover:opacity-90'
              "
            >
              <img
                :src="getMediaSrc(slide.src, slide.provider, 240)"
                :alt="slide.alt"
                loading="eager"
                class="w-full h-full object-cover object-top"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Kinetic Editorial Ribbon -->
  <div class="border-y border-white/[0.07] bg-[#0B0B0E] py-3.5 overflow-hidden select-none">
    <div class="animate-marquee items-center gap-8 text-[11px] uppercase tracking-[0.3em] text-[#9CA3AF]">
      <span class="flex items-center gap-8 shrink-0">
        <span>Weddings</span>
        <span class="text-[#D4AF7A]">◆</span>
        <span>Editorial Portraits</span>
        <span class="text-[#D4AF7A]">◆</span>
        <span>Private Celebrations</span>
        <span class="text-[#D4AF7A]">◆</span>
        <span>London &amp; Destination</span>
        <span class="text-[#D4AF7A]">◆</span>
        <span>Fine Retouching</span>
        <span class="text-[#D4AF7A]">◆</span>
      </span>
      <span class="flex items-center gap-8 shrink-0" aria-hidden="true">
        <span>Weddings</span>
        <span class="text-[#D4AF7A]">◆</span>
        <span>Editorial Portraits</span>
        <span class="text-[#D4AF7A]">◆</span>
        <span>Private Celebrations</span>
        <span class="text-[#D4AF7A]">◆</span>
        <span>London &amp; Destination</span>
        <span class="text-[#D4AF7A]">◆</span>
        <span>Fine Retouching</span>
        <span class="text-[#D4AF7A]">◆</span>
      </span>
    </div>
  </div>
</template>
