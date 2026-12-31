<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import { useHeroSlides } from "~/composables/useMedia";

const { data } = await useHeroSlides();
const slides = computed(() => data.value?.slides ?? []);
const activeIndex = ref(0);

const activeSlide = computed(() => slides.value[activeIndex.value] ?? null);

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
    <div
      aria-hidden="true"
      class="pointer-events-none absolute bottom-0 -left-32 w-[420px] h-[420px] rounded-full bg-emerald-500/[0.04] blur-[140px]"
    ></div>

    <div class="relative max-w-7xl mx-auto px-6 lg:px-10 w-full">
      <div class="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <!-- Editorial Copy -->
        <div class="lg:col-span-5 space-y-8">
          <div class="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#D4AF7A]">
            <span class="w-8 h-px bg-[#D4AF7A]/70"></span>
            <span>London, UK · Visual Storyteller</span>
          </div>

          <h1 class="font-display text-5xl sm:text-6xl lg:text-7xl font-medium leading-[1.03] tracking-tight text-[#F5F3EF]">
            Time Fades,
            <span class="block italic font-normal text-[#D4AF7A] mt-1">
              My Shots Don't.
            </span>
          </h1>

          <p class="text-base sm:text-lg text-[#9CA3AF] leading-relaxed max-w-md font-light">
            I don't just take pictures — I capture atmosphere. Weddings, editorial portraits, and raw moments crafted to outlast the moment.
          </p>

          <div class="flex flex-wrap items-center gap-4 pt-2">
            <NuxtLink
              to="/gallery"
              class="px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold bg-[#D4AF7A] text-[#08080A] hover:bg-[#E2C293] rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,122,0.28)]"
            >
              Explore Portfolio
            </NuxtLink>

            <a
              href="#contact"
              class="px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-medium text-[#F5F3EF] border border-white/15 hover:border-[#D4AF7A]/60 rounded-full transition-colors duration-300"
            >
              Get In Touch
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
          <div class="relative aspect-[4/5] sm:aspect-[16/13] lg:aspect-[5/4] rounded-2xl overflow-hidden bg-[#111114] border border-white/[0.08] shadow-2xl">
            <Transition
              mode="out-in"
              enter-active-class="transition-all duration-700 ease-out"
              enter-from-class="opacity-0 scale-105"
              enter-to-class="opacity-100 scale-100"
              leave-active-class="transition-all duration-500 ease-in"
              leave-from-class="opacity-100 scale-100"
              leave-to-class="opacity-0"
            >
              <div
                v-if="activeSlide"
                :key="activeSlide.id"
                class="relative w-full h-full"
              >
                <NuxtImg
                  :provider="activeSlide.provider === 'cloudinary' ? 'cloudinary' : undefined"
                  :src="activeSlide.src"
                  :alt="activeSlide.alt"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  fetchpriority="high"
                  class="w-full h-full object-cover"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-[#08080A]/85 via-[#08080A]/10 to-transparent"></div>

                <!-- Slide Caption -->
                <div class="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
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
                    <span>View All</span>
                    <i class="pi pi-arrow-up-right text-xs"></i>
                  </NuxtLink>
                </div>
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
