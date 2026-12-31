<script setup lang="ts">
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
          Bespoke photography and post-production tailored to your setting, timeline, and visual direction.
        </p>
      </div>

      <!-- Editorial Horizontal Rows -->
      <div class="border-t border-white/[0.08]">
        <div
          v-for="(service, idx) in services"
          :key="service.number"
          v-reveal="idx * 80"
          class="group py-10 lg:py-12 border-b border-white/[0.08] grid lg:grid-cols-12 gap-6 lg:gap-10 items-start hover:bg-white/[0.015] transition-colors px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl"
        >
          <div class="lg:col-span-1 font-mono text-xs tracking-widest text-[#D4AF7A]/80 pt-2">
            {{ service.number }}
          </div>

          <div class="lg:col-span-5 space-y-2">
            <h3 class="font-display text-3xl sm:text-4xl text-[#F5F3EF] group-hover:text-[#D4AF7A] transition-colors duration-300">
              {{ service.name }}
            </h3>
            <p class="text-sm text-[#9CA3AF] leading-relaxed">
              {{ service.tagline }}
            </p>
          </div>

          <div class="lg:col-span-6 flex flex-wrap gap-2.5 lg:justify-end">
            <span
              v-for="item in service.items"
              :key="item"
              class="px-4 py-2 rounded-full text-xs text-[#D1D5DB] bg-[#111114] border border-white/[0.08] group-hover:border-[#D4AF7A]/30 transition-colors"
            >
              {{ item }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
