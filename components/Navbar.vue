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
  <nav
    class="fixed top-0 inset-x-0 z-50 bg-[#08080A]/80 backdrop-blur-xl border-b border-white/[0.06] transition-colors duration-300"
  >
    <div class="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
      <!-- Brand -->
      <NuxtLink to="/" class="flex items-center gap-3.5 group" @click="closeNav">
        <img
          src="/logo.png"
          alt="EzzyGabby Logo"
          class="w-10 h-10 object-contain opacity-95 group-hover:opacity-100 transition-opacity duration-300"
        />
        <div class="leading-none">
          <span class="font-display text-2xl font-semibold tracking-wide text-[#F5F3EF] group-hover:text-[#D4AF7A] transition-colors duration-300">
            EzzyGabby
          </span>
          <span class="block text-[10px] uppercase tracking-[0.28em] text-[#D4AF7A]/80 mt-0.5">
            Photography
          </span>
        </div>
      </NuxtLink>

      <!-- Desktop Navigation -->
      <div class="hidden md:flex items-center gap-10">
        <ul class="flex items-center gap-8">
          <li v-for="link in links" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="text-xs uppercase tracking-[0.2em] text-[#9CA3AF] hover:text-[#F5F3EF] transition-colors duration-300 relative py-1 group"
            >
              {{ link.name }}
              <span class="absolute bottom-0 left-0 w-0 h-px bg-[#D4AF7A] group-hover:w-full transition-all duration-300"></span>
            </NuxtLink>
          </li>
        </ul>

        <a
          href="/#book"
          class="px-6 py-2.5 text-xs uppercase tracking-[0.2em] font-medium bg-[#D4AF7A] text-[#08080A] hover:bg-[#E2C293] rounded-full transition-all duration-300 hover:shadow-[0_0_25px_rgba(212,175,122,0.3)]"
        >
          Book Session
        </a>
      </div>

      <!-- Mobile Menu Toggle -->
      <button
        type="button"
        class="md:hidden w-10 h-10 flex items-center justify-center rounded-full border border-white/15 text-[#F5F3EF] hover:border-[#D4AF7A] hover:text-[#D4AF7A] transition-colors duration-300"
        aria-label="Toggle navigation menu"
        @click="navOpen = !navOpen"
      >
        <i :class="navOpen ? 'pi pi-times' : 'pi pi-bars'" class="text-base"></i>
      </button>
    </div>

    <!-- Mobile Navigation Drawer -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="navOpen"
        class="md:hidden bg-[#0E0E12]/95 backdrop-blur-2xl border-t border-white/[0.06] px-6 py-6"
      >
        <ul class="space-y-2">
          <li v-for="link in links" :key="link.to">
            <NuxtLink
              :to="link.to"
              @click="closeNav"
              class="block py-3 text-sm uppercase tracking-[0.2em] text-[#9CA3AF] hover:text-[#D4AF7A] border-b border-white/[0.04] transition-colors"
            >
              {{ link.name }}
            </NuxtLink>
          </li>
        </ul>

        <a
          href="/#book"
          @click="closeNav"
          class="mt-6 block w-full text-center px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold bg-[#D4AF7A] text-[#08080A] rounded-full hover:bg-[#E2C293] transition-colors"
        >
          Book Session
        </a>
      </div>
    </Transition>
  </nav>
</template>
