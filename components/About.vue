<script setup lang="ts">
const principles = [
  {
    number: "01",
    title: "Unforced Presence",
    description: "Gentle direction that leaves room for genuine laughter, quiet glances, and atmosphere.",
  },
  {
    number: "02",
    title: "Editorial Finish",
    description: "Deliberate framing and true-to-tone color grading built to look timeless years from now.",
  },
  {
    number: "03",
    title: "Tailored Experience",
    description: "From intimate studio portraits to full-day weddings, every session moves at your pace.",
  },
];
</script>

<template>
  <section id="about" class="relative py-24 lg:py-32 bg-[#0B0B0E] border-t border-white/[0.05]">
    <div class="max-w-7xl mx-auto px-6 lg:px-10">
      <div class="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <!-- Left Column -->
        <div v-reveal class="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
          <div class="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#D4AF7A]">
            <span>01</span>
            <span class="w-8 h-px bg-[#D4AF7A]/60"></span>
            <span>The Artist</span>
          </div>

          <h2 class="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.06] text-[#F5F3EF]">
            Honest Moments,
            <span class="block italic font-normal text-[#D4AF7A]">Quietly Framed.</span>
          </h2>
        </div>

        <!-- Right Column -->
        <div v-reveal="120" class="lg:col-span-7 space-y-8">
          <blockquote class="font-display text-2xl sm:text-3xl text-[#F5F3EF] font-normal leading-snug border-l-2 border-[#D4AF7A]/60 pl-6">
            “A photograph shouldn't just show how a moment looked — it should bring back how the room felt.”
          </blockquote>

          <div class="space-y-5 text-base sm:text-lg text-[#9CA3AF] leading-relaxed font-light">
            <p>
              I'm <span class="text-[#F5F3EF] font-medium">Okorobobi Godwin</span>, a London-based photographer drawn to natural light, honest expression, and the subtle details most people miss in passing.
            </p>
            <p>
              Whether documenting a wedding, shaping a personal portrait, or capturing an evening celebration, my focus is simple: create calm, unhurried imagery that feels deeply personal and unmistakably yours.
            </p>
          </div>

          <div class="pt-2">
            <a
              href="#contact"
              class="inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] font-semibold text-[#D4AF7A] hover:text-[#E2C293] transition-colors group"
            >
              <span>Start a Conversation</span>
              <i class="pi pi-arrow-right text-xs transition-transform duration-300 group-hover:translate-x-1"></i>
            </a>
          </div>
        </div>
      </div>

      <!-- Hairline Divided Editorial Pillars (No Boxes) -->
      <div class="mt-20 pt-12 border-t border-white/[0.08] grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
        <div
          v-for="(item, idx) in principles"
          :key="item.number"
          v-reveal="idx * 90"
          class="py-6 md:py-0 md:px-8 first:pt-0 first:md:pl-0 last:pb-0 last:md:pr-0 space-y-3"
        >
          <span class="font-mono text-[11px] tracking-widest text-[#D4AF7A]/80">
            {{ item.number }}
          </span>
          <h3 class="font-display text-2xl sm:text-3xl text-[#F5F3EF]">
            {{ item.title }}
          </h3>
          <p class="text-sm text-[#9CA3AF] leading-relaxed">
            {{ item.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
