<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { getMediaSrc, getMediaSrcSet, useGalleryImages } from "~/composables/useMedia";

const PAGE_SIZE = 16;

const { data } = await useGalleryImages();
const allImages = computed(() => data.value?.images ?? []);
const categories = computed(() => ["All", ...(data.value?.categories ?? [])]);

const selectedCategory = ref("All");
const visibleCount = ref(PAGE_SIZE);
const lightboxIndex = ref<number | null>(null);

const filteredImages = computed(() => {
  if (selectedCategory.value === "All") return allImages.value;
  return allImages.value.filter(
    (img) => img.category === selectedCategory.value
  );
});

const displayedImages = computed(() =>
  filteredImages.value.slice(0, visibleCount.value)
);

const hasMore = computed(
  () => visibleCount.value < filteredImages.value.length
);

const remainingCount = computed(() =>
  Math.max(0, filteredImages.value.length - visibleCount.value)
);

const activeLightboxImage = computed(() =>
  lightboxIndex.value !== null
    ? filteredImages.value[lightboxIndex.value] ?? null
    : null
);

watch(selectedCategory, () => {
  visibleCount.value = PAGE_SIZE;
  lightboxIndex.value = null;
});

const loadMore = () => {
  visibleCount.value += PAGE_SIZE;
};

const openLightbox = (index: number) => {
  lightboxIndex.value = index;
};

const closeLightbox = () => {
  lightboxIndex.value = null;
};

const prevLightbox = () => {
  if (lightboxIndex.value === null || filteredImages.value.length === 0) return;
  lightboxIndex.value =
    (lightboxIndex.value - 1 + filteredImages.value.length) %
    filteredImages.value.length;
};

const nextLightbox = () => {
  if (lightboxIndex.value === null || filteredImages.value.length === 0) return;
  lightboxIndex.value =
    (lightboxIndex.value + 1) % filteredImages.value.length;
};

const onKeydown = (e: KeyboardEvent) => {
  if (lightboxIndex.value === null) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") prevLightbox();
  if (e.key === "ArrowRight") nextLightbox();
};

onMounted(() => {
  window.addEventListener("keydown", onKeydown);
});

onUnmounted(() => {
  window.removeEventListener("keydown", onKeydown);
});
</script>

<template>
  <section id="gallery" class="pt-32 pb-24 px-6 lg:px-10 max-w-7xl mx-auto">
    <!-- Editorial Header -->
    <div class="text-center space-y-4 mb-12">
      <div class="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#D4AF7A]">
        <span class="w-8 h-px bg-[#D4AF7A]/60"></span>
        <span>Full Archive</span>
        <span class="w-8 h-px bg-[#D4AF7A]/60"></span>
      </div>
      <h1 class="font-display text-5xl sm:text-6xl font-medium text-[#F5F3EF]">
        Portfolio
      </h1>
      <p class="text-sm sm:text-base text-[#9CA3AF] max-w-lg mx-auto">
        Selected frames across weddings, portraits, and private celebrations. Click any photograph to view full screen.
      </p>
    </div>

    <!-- Category Filter Pills -->
    <div class="flex flex-wrap items-center justify-center gap-2.5 mb-12">
      <button
        v-for="category in categories"
        :key="category"
        type="button"
        @click="selectedCategory = category"
        class="px-5 py-2 rounded-full text-xs uppercase tracking-[0.18em] transition-all duration-300 cursor-pointer border"
        :class="
          selectedCategory === category
            ? 'bg-[#D4AF7A] text-[#08080A] border-[#D4AF7A] font-semibold'
            : 'bg-[#111114] text-[#9CA3AF] border-white/10 hover:border-[#D4AF7A]/50 hover:text-[#F5F3EF]'
        "
      >
        {{ category }}
      </button>
    </div>

    <!-- Uniform Editorial Masonry Columns -->
    <div class="columns-2 md:columns-3 lg:columns-4 gap-4 md:gap-6 space-y-4 md:space-y-6">
      <button
        v-for="(image, idx) in displayedImages"
        :key="image.id"
        type="button"
        @click="openLightbox(idx)"
        class="group relative block w-full break-inside-avoid overflow-hidden rounded-xl bg-[#111114] border border-white/[0.06] text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D4AF7A]"
        :class="image.aspect === 'portrait' ? 'aspect-[3/4]' : 'aspect-square'"
      >
        <img
          :src="getMediaSrc(image.src, image.provider, 640)"
          :srcset="getMediaSrcSet(image.src, image.provider)"
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          :alt="image.alt"
          :loading="idx < 8 ? 'eager' : 'lazy'"
          decoding="async"
          class="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-[#08080A]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span class="text-[10px] uppercase tracking-[0.2em] text-[#D4AF7A]">
            {{ image.category }}
          </span>
          <i class="pi pi-expand text-xs text-[#F5F3EF]"></i>
        </div>
      </button>
    </div>

    <!-- Load More -->
    <div v-if="hasMore" class="mt-14 text-center">
      <button
        type="button"
        @click="loadMore"
        class="px-8 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold border border-[#D4AF7A]/50 text-[#F5F3EF] hover:bg-[#D4AF7A] hover:text-[#08080A] transition-all duration-300 cursor-pointer"
      >
        Load More ({{ remainingCount }} remaining)
      </button>
    </div>
  </section>

  <!-- Lightbox Modal -->
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-250 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="activeLightboxImage"
        class="fixed inset-0 z-[100] bg-[#08080A]/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
        @click.self="closeLightbox"
      >
        <button
          type="button"
          aria-label="Close lightbox"
          @click="closeLightbox"
          class="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-[#D4AF7A] text-[#F5F3EF] hover:text-[#08080A] flex items-center justify-center transition-colors cursor-pointer"
        >
          <i class="pi pi-times text-base"></i>
        </button>

        <button
          type="button"
          aria-label="Previous image"
          @click="prevLightbox"
          class="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-white/10 hover:bg-[#D4AF7A] text-[#F5F3EF] hover:text-[#08080A] flex items-center justify-center transition-colors cursor-pointer"
        >
          <i class="pi pi-chevron-left text-base"></i>
        </button>

        <div class="max-w-5xl max-h-[85vh] flex flex-col items-center gap-4">
          <img
            :src="getMediaSrc(activeLightboxImage.src, activeLightboxImage.provider, 1400)"
            :alt="activeLightboxImage.alt"
            class="max-h-[78vh] w-auto object-contain rounded-lg shadow-2xl"
          />
          <div class="flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-[#9CA3AF]">
            <span class="text-[#D4AF7A]">{{ activeLightboxImage.category }}</span>
            <span>·</span>
            <span>
              {{ (lightboxIndex ?? 0) + 1 }} / {{ filteredImages.length }}
            </span>
          </div>
        </div>

        <button
          type="button"
          aria-label="Next image"
          @click="nextLightbox"
          class="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-white/10 hover:bg-[#D4AF7A] text-[#F5F3EF] hover:text-[#08080A] flex items-center justify-center transition-colors cursor-pointer"
        >
          <i class="pi pi-chevron-right text-base"></i>
        </button>
      </div>
    </Transition>
  </Teleport>
</template>
