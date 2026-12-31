<script setup lang="ts">
const currentYear = new Date().getFullYear();
</script>

<template>
  <footer class="bg-[#08080A] border-t border-white/[0.06] text-[#F5F3EF] overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-10">
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-white/[0.06]">
        <!-- Brand -->
        <div class="lg:col-span-2 space-y-5">
          <div class="flex items-center gap-3.5">
            <img src="/logo.png" alt="EzzyGabby Logo" class="w-11 h-11 object-contain" />
            <div>
              <h3 class="font-display text-2xl font-semibold text-[#F5F3EF]">EzzyGabby</h3>
              <p class="text-[10px] uppercase tracking-[0.25em] text-[#D4AF7A]">Visual Archive</p>
            </div>
          </div>
          <p class="text-sm text-[#9CA3AF] leading-relaxed max-w-md font-light">
            Capturing life's fleeting moments with intention, craft, and timeless editorial aesthetics.
          </p>

          <div class="flex items-center gap-3 pt-2">
            <a
              href="mailto:Bymini2007@gmail.com"
              aria-label="Email"
              class="w-10 h-10 rounded-full border border-white/10 hover:border-[#D4AF7A] flex items-center justify-center text-[#9CA3AF] hover:text-[#D4AF7A] transition-colors"
            >
              <i class="pi pi-envelope text-sm"></i>
            </a>
            <a
              href="tel:+44749506859"
              aria-label="Phone"
              class="w-10 h-10 rounded-full border border-white/10 hover:border-[#D4AF7A] flex items-center justify-center text-[#9CA3AF] hover:text-[#D4AF7A] transition-colors"
            >
              <i class="pi pi-phone text-sm"></i>
            </a>
            <a
              href="https://wa.me/message/I3R2FEEATO4PA1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              class="w-10 h-10 rounded-full border border-white/10 hover:border-[#D4AF7A] flex items-center justify-center text-[#9CA3AF] hover:text-[#D4AF7A] transition-colors"
            >
              <i class="pi pi-whatsapp text-sm"></i>
            </a>
            <a
              href="#"
              aria-label="Instagram"
              class="w-10 h-10 rounded-full border border-white/10 hover:border-[#D4AF7A] flex items-center justify-center text-[#9CA3AF] hover:text-[#D4AF7A] transition-colors"
            >
              <i class="pi pi-instagram text-sm"></i>
            </a>
          </div>
        </div>

        <!-- Navigation -->
        <div class="space-y-4">
          <h4 class="text-xs uppercase tracking-[0.22em] text-[#D4AF7A]">Explore</h4>
          <ul class="space-y-3 text-sm text-[#9CA3AF]">
            <li><NuxtLink to="/#about" class="hover:text-[#F5F3EF] transition-colors">About Me</NuxtLink></li>
            <li><NuxtLink to="/#services" class="hover:text-[#F5F3EF] transition-colors">Services</NuxtLink></li>
            <li><NuxtLink to="/gallery" class="hover:text-[#F5F3EF] transition-colors">Portfolio</NuxtLink></li>
            <li><NuxtLink to="/#book" class="hover:text-[#F5F3EF] transition-colors">Book Session</NuxtLink></li>
            <li><NuxtLink to="/#contact" class="hover:text-[#F5F3EF] transition-colors">Contact</NuxtLink></li>
          </ul>
        </div>

        <!-- Contact -->
        <div class="space-y-4">
          <h4 class="text-xs uppercase tracking-[0.22em] text-[#D4AF7A]">Studio</h4>
          <ul class="space-y-3 text-sm text-[#9CA3AF]">
            <li>170 Romford Rd, London E7 9HY, UK</li>
            <li>
              <a href="mailto:Bymini2007@gmail.com" class="hover:text-[#F5F3EF] transition-colors">
                Bymini2007@gmail.com
              </a>
            </li>
            <li>
              <a href="tel:+44749506859" class="hover:text-[#F5F3EF] transition-colors">
                +44 7495 06859
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Oversized Editorial Wordmark -->
      <div class="py-10 border-b border-white/[0.06] text-center select-none">
        <p class="font-display text-[13vw] sm:text-[11vw] lg:text-[9.5rem] leading-none tracking-tight text-white/[0.04] font-semibold uppercase">
          EzzyGabby
        </p>
      </div>

      <div class="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#6B7280]">
        <p>&copy; {{ currentYear }} <span class="text-[#D4AF7A]">EzzyGabby</span>. All rights reserved.</p>
        <div class="flex items-center gap-6">
          <a href="#" class="hover:text-[#F5F3EF] transition-colors">Privacy Policy</a>
          <a href="#" class="hover:text-[#F5F3EF] transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
</template>
