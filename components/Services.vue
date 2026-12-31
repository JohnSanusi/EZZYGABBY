<script setup lang="ts">
const services = [
  {
    number: "01",
    icon: "pi pi-user",
    name: "Portrait & Lifestyle",
    description: "For the bold, the soft, the real you — captured with natural poise and depth.",
    items: [
      "Individual & Couple Portraits",
      "Personal Brand Shots",
      "Lifestyle Photography",
      "Family Sessions",
      "Professional Headshots",
    ],
  },
  {
    number: "02",
    icon: "pi pi-calendar",
    name: "Events & Celebrations",
    description: "Turning fleeting moments and atmosphere into timeless visual heirlooms.",
    items: [
      "Weddings",
      "Birthdays",
      "Graduations",
      "Corporate Events",
      "Concerts & Private Parties",
    ],
  },
  {
    number: "03",
    icon: "pi pi-sliders-h",
    name: "Editing & Enhancements",
    description: "Because raw isn't always ready — refined finishing that elevates every frame.",
    items: [
      "Professional Retouching",
      "Editorial Color Grading",
      "Background Cleanup",
      "Skin Smoothing & Blemish Fixes",
      "Creative Direction Edits",
    ],
  },
];
</script>

<template>
  <section id="services" class="relative py-24 lg:py-32 bg-[#08080A] border-t border-white/[0.05]">
    <div class="max-w-7xl mx-auto px-6 lg:px-10">
      <!-- Header -->
      <div v-reveal class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-18">
        <div class="space-y-4">
          <div class="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#D4AF7A]">
            <span>02</span>
            <span class="w-8 h-px bg-[#D4AF7A]/60"></span>
            <span>Services</span>
          </div>
          <h2 class="font-display text-4xl sm:text-5xl font-medium text-[#F5F3EF]">
            Crafted For Every Occasion
          </h2>
        </div>
        <p class="text-sm sm:text-base text-[#9CA3AF] max-w-md">
          Tailored photography and post-production packages designed around your timeline, setting, and aesthetic.
        </p>
      </div>

      <!-- Service Cards -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        <div
          v-for="(service, idx) in services"
          :key="service.number"
          v-reveal="idx * 100"
          class="group relative p-8 rounded-2xl bg-[#111114] border border-white/[0.07] hover:border-[#D4AF7A]/40 transition-all duration-500 flex flex-col"
        >
          <div class="flex items-center justify-between mb-8">
            <span class="font-mono text-xs tracking-widest text-[#D4AF7A]/80">
              {{ service.number }}
            </span>
            <div class="w-11 h-11 rounded-full bg-white/[0.04] border border-white/[0.08] group-hover:border-[#D4AF7A]/40 flex items-center justify-center transition-colors duration-300">
              <i :class="service.icon" class="text-base text-[#D4AF7A]"></i>
            </div>
          </div>

          <h3 class="font-display text-3xl text-[#F5F3EF] group-hover:text-[#D4AF7A] transition-colors duration-300 mb-3">
            {{ service.name }}
          </h3>

          <p class="text-sm text-[#9CA3AF] leading-relaxed mb-8">
            {{ service.description }}
          </p>

          <ul class="space-y-3 pt-6 mt-auto border-t border-white/[0.07]">
            <li
              v-for="item in service.items"
              :key="item"
              class="flex items-center gap-3 text-sm text-[#D1D5DB]"
            >
              <span class="w-1.5 h-1.5 rounded-full bg-[#D4AF7A]/80 shrink-0"></span>
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
