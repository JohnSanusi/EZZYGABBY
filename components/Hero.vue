<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import { getMediaSrc, getMediaSrcSet, useHeroSlides } from "~/composables/useMedia";

const { data } = await useHeroSlides();
const slides = computed(() => data.value?.slides ?? []);
const activeIndex = ref(0);

const activeSlide = computed(() => slides.value[activeIndex.value] ?? null);

useHead(() => {
  const first = slides.value[0];
  if (!first) return {};
  return {
    link: [
      {
        rel: "preload",
        as: "image",
        href: getMediaSrc(first.src, first.provider, 1200),
        imagesrcset: getMediaSrcSet(first.src, first.provider),
        imagesizes: "(max-width: 1024px) 100vw, 58vw",
      },
    ],
  };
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
    timer = setInterval(nextSlide, 5500);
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
    class="relative min-h-screen pt-28 pb-16 lg:pt-32 lg:pb-20 flex items-center bg-[#08080A] overflow-hidden"
  >
    <!-- Subtle editorial ambient glow -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -top-40 right-0 w-[520px] h-[520px] rounded-full bg-[#D4AF7A]/[0.06] blur-[140px]"
    ></div>

    <div class="relative max-w-7xl mx-auto px-6 lg:px-10 w-full">
      <div class="grid lg:grid-cols-12 gap-12 lg:gap-12 items-center">
        <!-- Editorial Copy -->
        <div class="lg:col-span-5 space-y-8">
          <div class="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#D4AF7A]">
            <span class="w-8 h-px bg-[#D4AF7A]/70"></span>
            <span>London · Editorial &amp; Event Photography</span>
          </div>

          <h1 class="font-display text-5xl sm:text-6xl lg:text-[4.5rem] font-medium leading-[1.02] tracking-tight text-[#F5F3EF]">
            Time Fades,
            <span class="block italic font-normal text-[#D4AF7A] mt-1">
              The Frame Remains.
            </span>
          </h1>

          <p class="text-base sm:text-lg text-[#9CA3AF] leading-relaxed max-w-md font-light">
            Unscripted emotion, sculpted light, and quiet elegance. Weddings, intimate portraits, and celebrations composed to endure.
          </p>

          <div class="flex flex-wrap items-center gap-4 pt-2">
            <NuxtLink
              to="/gallery"
              class="px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold bg-[#D4AF7A] text-[#08080A] hover:bg-[#E2C293] rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,122,0.28)]"
            >
              View Portfolio
            </NuxtLink>

            <a
              href="#book"
              class="px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-medium text-[#F5F3EF] border border-white/15 hover:border-[#D4AF7A]/60 rounded-full transition-colors duration-300"
            >
              Book a Session
            </a>
          </div>

          <!-- Slide Index Controls -->
          <div v-if="slides.length > 1" class="pt-6 border-t border-white/[0.08] flex items-center justify-between max-w-md">
            <div class="flex items-center gap-2">
              <button
                v-for="(slide, idx) in slides"
                :key="slide.id"
                type="button"
                :aria-label="`View slide ${idx + 1}: ${slide.title}`"
                @click="setSlide(idx)"
                class="h-1 rounded-full transition-all duration-500 cursor-pointer"
                :class="
                  idx === activeIndex
                    ? 'w-10 bg-[#D4AF7A]'
                    : 'w-4 bg-white/20 hover:bg-white/40'
                "
              ></button>
            </div>
            <span class="text-xs font-mono tracking-widest text-[#9CA3AF]">
              {{ String(activeIndex + 1).padStart(2, "0") }} /
              {{ String(slides.length).padStart(2, "0") }}
            </span>
          </div>
        </div>

        <!-- Editorial Showcase Frame -->
        <div class="lg:col-span-7">
          <div class="relative aspect-[4/5] sm:aspect-[16/13] lg:aspect-[5/4] w-full rounded-2xl overflow-hidden bg-[#111114] border border-white/[0.08] shadow-2xl">
            <div
              v-for="(slide, idx) in slides"
              :key="slide.id"
              class="absolute inset-0 transition-all duration-700 ease-out"
              :class="
                idx === activeIndex
                  ? 'opacity-100 scale-100 z-10'
                  : 'opacity-0 scale-105 z-0 pointer-events-none'
              "
            >
              <img
                :src="getMediaSrc(slide.src, slide.provider, 1200)"
                :srcset="getMediaSrcSet(slide.src, slide.provider)"
                sizes="(max-width: 1024px) 100vw, 58vw"
                :alt="slide.alt"
                :fetchpriority="idx === 0 ? 'high' : 'auto'"
                loading="eager"
                decoding="async"
                class="w-full h-full object-cover object-top"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-[#08080A]/85 via-[#08080A]/10 to-transparent"></div>
            </div>

            <!-- Slide Caption -->
            <div
              v-if="activeSlide"
              class="absolute bottom-6 left-6 right-6 z-20 flex items-end justify-between gap-4"
            >
              <div>
                <p class="text-[11px] uppercase tracking-[0.25em] text-[#D4AF7A] mb-1">
                  Featured Series
                </p>
                <h2 class="font-display text-2xl sm:text-3xl text-[#F5F3EF] font-medium">
                  {{ activeSlide.title }}
                </h2>
                <p v-if="activeSlide.subtitle" class="text-xs sm:text-sm text-[#9CA3AF] mt-0.5">
                  {{ activeSlide.subtitle }}
                </p>
              </div>

              <NuxtLink
                to="/gallery"
                class="hidden sm:inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#F5F3EF] hover:text-[#D4AF7A] transition-colors shrink-0"
              >
                <span>Explore</span>
                <i class="pi pi-arrow-up-right text-xs"></i>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
