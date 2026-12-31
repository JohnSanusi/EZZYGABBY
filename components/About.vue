<script setup lang="ts">
const stats = [
  { value: "500+", label: "Events Captured" },
  { value: "1000+", label: "Happy Clients" },
  { value: "5+", label: "Years Experience" },
  { value: "5★", label: "Rated Service" },
];

const pillars = [
  {
    icon: "pi pi-heart",
    title: "Passionate",
    description: "Every frame is composed with intention, emotion, and respect for your story.",
  },
  {
    icon: "pi pi-star",
    title: "Editorial Standard",
    description: "High-resolution delivery, refined color grading, and timeless composition.",
  },
  {
    icon: "pi pi-users",
    title: "Client-Focused",
    description: "Calm direction and effortless sessions tailored around your vision.",
  },
];
</script>

<template>
  <section id="about" class="relative py-24 lg:py-32 bg-[#0B0B0E] border-t border-white/[0.05]">
    <div class="max-w-7xl mx-auto px-6 lg:px-10">
      <div class="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <!-- Left Column -->
        <div v-reveal class="lg:col-span-5 space-y-5">
          <div class="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#D4AF7A]">
            <span>01</span>
            <span class="w-8 h-px bg-[#D4AF7A]/60"></span>
            <span>The Artist</span>
          </div>

          <h2 class="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] text-[#F5F3EF]">
            Telling Stories
            <span class="block italic font-normal text-[#D4AF7A]">Through The Lens</span>
          </h2>
        </div>

        <!-- Right Column -->
        <div v-reveal="120" class="lg:col-span-7 space-y-8">
          <p class="text-xl sm:text-2xl text-[#F5F3EF] font-light leading-relaxed">
            Hi, I'm <span class="text-[#D4AF7A] font-medium">Okorobobi Godwin</span>, a photographer with a passion for capturing real, honest moments.
          </p>

          <p class="text-base sm:text-lg text-[#9CA3AF] leading-relaxed">
            Whether it's intimate portraits, milestone celebrations, or everyday life, I aim to create images that feel natural, meaningful, and timeless. Every photograph tells a story—and I'm here to help you tell yours.
          </p>

          <!-- Stats Row -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-6 py-8 border-y border-white/[0.08]">
            <div v-for="stat in stats" :key="stat.label" class="space-y-1">
              <div class="font-display text-3xl sm:text-4xl font-semibold text-[#D4AF7A]">
                {{ stat.value }}
              </div>
              <div class="text-xs uppercase tracking-[0.15em] text-[#9CA3AF]">
                {{ stat.label }}
              </div>
            </div>
          </div>

          <div class="pt-1">
            <a
              href="#contact"
              class="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] font-semibold text-[#F5F3EF] hover:text-[#D4AF7A] transition-colors group"
            >
              <span>Let's Work Together</span>
              <i class="pi pi-arrow-right text-xs transition-transform duration-300 group-hover:translate-x-1"></i>
            </a>
          </div>
        </div>
      </div>

      <!-- Three Pillars -->
      <div class="grid md:grid-cols-3 gap-6 mt-16 lg:mt-20">
        <div
          v-for="(pillar, idx) in pillars"
          :key="pillar.title"
          v-reveal="idx * 100"
          class="p-8 rounded-2xl bg-[#111114] border border-white/[0.06] hover:border-[#D4AF7A]/35 transition-colors duration-300"
        >
          <div class="w-11 h-11 rounded-full bg-[#D4AF7A]/10 border border-[#D4AF7A]/25 flex items-center justify-center mb-5">
            <i :class="pillar.icon" class="text-base text-[#D4AF7A]"></i>
          </div>
          <h3 class="font-display text-2xl text-[#F5F3EF] mb-2">{{ pillar.title }}</h3>
          <p class="text-sm text-[#9CA3AF] leading-relaxed">{{ pillar.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
