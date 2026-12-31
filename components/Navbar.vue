<script setup lang="ts">
import { ref } from "vue";

const navOpen = ref(false);

const links = [
  { name: "About", to: "/#about" },
  { name: "Services", to: "/#services" },
  { name: "Portfolio", to: "/gallery" },
  { name: "Contact", to: "/#contact" },
];

const closeNav = () => {
  navOpen.value = false;
};
</script>

<template>
  <header class="fixed top-0 inset-x-0 z-50 pointer-events-none">
    <div class="max-w-7xl mx-auto px-5 sm:px-8 pt-4 sm:pt-5 flex items-center justify-between gap-4">
      <!-- Brand -->
      <NuxtLink
        to="/"
        @click="closeNav"
        class="pointer-events-auto inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#0E0E12]/75 backdrop-blur-xl border border-white/[0.08] hover:border-[#D4AF7A]/40 transition-colors duration-300 group"
      >
        <img
          src="/logo.png"
          alt="EzzyGabby Logo"
          class="w-7 h-7 object-contain opacity-95"
        />
        <span class="font-display text-xl font-semibold tracking-wide text-[#F5F3EF] group-hover:text-[#D4AF7A] transition-colors">
          EzzyGabby
        </span>
      </NuxtLink>

      <!-- Centered Floating Pill Nav (Desktop) -->
      <nav
        aria-label="Primary"
        class="pointer-events-auto hidden md:flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#0E0E12]/75 backdrop-blur-xl border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
      >
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.2em] text-[#9CA3AF] hover:text-[#F5F3EF] hover:bg-white/[0.05] transition-all duration-300"
        >
          {{ link.name }}
        </NuxtLink>
      </nav>

      <!-- Right CTA + Mobile Trigger -->
      <div class="pointer-events-auto flex items-center gap-3">
        <a
          href="/#book"
          class="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[11px] uppercase tracking-[0.2em] font-semibold bg-[#D4AF7A] text-[#08080A] hover:bg-[#E2C293] transition-all duration-300 shadow-[0_8px_24px_rgba(212,175,122,0.2)]"
        >
          <span>Reserve</span>
          <i class="pi pi-arrow-up-right text-[10px]"></i>
        </a>

        <button
          type="button"
          class="md:hidden w-11 h-11 flex items-center justify-center rounded-full bg-[#0E0E12]/80 backdrop-blur-xl border border-white/15 text-[#F5F3EF] hover:border-[#D4AF7A] hover:text-[#D4AF7A] transition-colors cursor-pointer"
          aria-label="Toggle navigation menu"
          @click="navOpen = !navOpen"
        >
          <i :class="navOpen ? 'pi pi-times' : 'pi pi-bars'" class="text-sm"></i>
        </button>
      </div>
    </div>

    <!-- Fullscreen Editorial Mobile Overlay -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="navOpen"
        class="pointer-events-auto md:hidden fixed inset-0 z-[60] bg-[#08080A]/98 backdrop-blur-2xl flex flex-col justify-between px-8 py-24"
      >
        <button
          type="button"
          aria-label="Close navigation menu"
          @click="closeNav"
          class="absolute top-5 right-5 w-11 h-11 flex items-center justify-center rounded-full bg-white/[0.06] border border-white/15 text-[#F5F3EF] hover:border-[#D4AF7A] hover:text-[#D4AF7A] transition-colors cursor-pointer"
        >
          <i class="pi pi-times text-base"></i>
        </button>
        <ul class="space-y-6">
          <li v-for="(link, idx) in links" :key="link.to">
            <NuxtLink
              :to="link.to"
              @click="closeNav"
              class="flex items-baseline gap-4 group"
            >
              <span class="font-mono text-xs text-[#D4AF7A]/70">
                0{{ idx + 1 }}
              </span>
              <span class="font-display text-4xl text-[#F5F3EF] group-hover:text-[#D4AF7A] group-hover:italic transition-all">
                {{ link.name }}
              </span>
            </NuxtLink>
          </li>
        </ul>

        <div class="space-y-5 border-t border-white/[0.08] pt-8">
          <a
            href="/#book"
            @click="closeNav"
            class="block w-full text-center px-6 py-4 text-xs uppercase tracking-[0.22em] font-semibold bg-[#D4AF7A] text-[#08080A] rounded-full"
          >
            Reserve a Session
          </a>
          <p class="text-center text-xs tracking-widest uppercase text-[#6B7280]">
            London, UK · Available Worldwide
          </p>
        </div>
      </div>
    </Transition>
  </header>
</template>
