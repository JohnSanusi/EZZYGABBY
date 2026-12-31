<script setup lang="ts">
import { reactive, ref } from "vue";
import { push, Notification } from "notivue";
import { useBookingForm } from "~/composables/useBookingForm";

const isSending = ref(false);
const formData = reactive({
  name: "",
  email: "",
  date: "",
  time: "",
  options: "",
  notes: "",
});
const { sendBookingForm } = useBookingForm();

const submitForm = async () => {
  const bookingData = { ...formData };

  if (
    !bookingData.name ||
    !bookingData.email ||
    !bookingData.date ||
    !bookingData.time ||
    !bookingData.options
  ) {
    push.warning("Please fill all required fields");
    return;
  }

  isSending.value = true;
  try {
    await sendBookingForm(bookingData);
    push.success({
      title: "Booking Successful",
      message: "I'll get back to you within 24 hours",
    });

    formData.name = "";
    formData.email = "";
    formData.date = "";
    formData.time = "";
    formData.options = "";
    formData.notes = "";
  } catch {
    push.error({
      title: "Booking Failed",
      message: "Something went wrong, please try again",
    });
  } finally {
    isSending.value = false;
  }
};
</script>

<template>
  <Notivue v-slot="item" theme="dark">
    <Notification :item="item" />
  </Notivue>

  <section id="book" class="relative py-24 lg:py-32 bg-[#08080A] border-t border-white/[0.05]">
    <div class="max-w-4xl mx-auto px-6 lg:px-10">
      <!-- Header -->
      <div v-reveal class="text-center space-y-4 mb-14">
        <div class="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#D4AF7A]">
          <span>04</span>
          <span class="w-8 h-px bg-[#D4AF7A]/60"></span>
          <span>Reservations</span>
        </div>
        <h2 class="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#F5F3EF]">
          Reserve Your Session
        </h2>
        <p class="text-sm sm:text-base text-[#9CA3AF] max-w-xl mx-auto">
          Select your preferred date and session type. I'll review availability and respond within 24 hours.
        </p>
      </div>

      <!-- Form Surface -->
      <div
        v-reveal="100"
        class="p-8 sm:p-10 lg:p-12 rounded-2xl bg-[#111114] border border-white/[0.08] shadow-2xl"
      >
        <form @submit.prevent="submitForm" class="space-y-6">
          <div class="grid sm:grid-cols-2 gap-6">
            <div class="space-y-2">
              <label for="book-name" class="block text-xs uppercase tracking-[0.18em] text-[#9CA3AF]">
                Full Name
              </label>
              <input
                id="book-name"
                v-model="formData.name"
                type="text"
                placeholder="John Doe"
                class="w-full bg-[#08080A] border border-white/10 focus:border-[#D4AF7A] text-[#F5F3EF] placeholder-[#4B5563] px-4 py-3.5 rounded-xl outline-none transition-colors"
              />
            </div>

            <div class="space-y-2">
              <label for="book-email" class="block text-xs uppercase tracking-[0.18em] text-[#9CA3AF]">
                Email Address
              </label>
              <input
                id="book-email"
                v-model="formData.email"
                type="email"
                placeholder="johndoe@gmail.com"
                class="w-full bg-[#08080A] border border-white/10 focus:border-[#D4AF7A] text-[#F5F3EF] placeholder-[#4B5563] px-4 py-3.5 rounded-xl outline-none transition-colors"
              />
            </div>
          </div>

          <div class="grid sm:grid-cols-2 gap-6">
            <div class="space-y-2">
              <label for="book-date" class="block text-xs uppercase tracking-[0.18em] text-[#9CA3AF]">
                Preferred Date
              </label>
              <input
                id="book-date"
                v-model="formData.date"
                type="date"
                class="w-full bg-[#08080A] border border-white/10 focus:border-[#D4AF7A] text-[#F5F3EF] px-4 py-3.5 rounded-xl outline-none transition-colors"
              />
            </div>

            <div class="space-y-2">
              <label for="book-time" class="block text-xs uppercase tracking-[0.18em] text-[#9CA3AF]">
                Preferred Time
              </label>
              <input
                id="book-time"
                v-model="formData.time"
                type="time"
                class="w-full bg-[#08080A] border border-white/10 focus:border-[#D4AF7A] text-[#F5F3EF] px-4 py-3.5 rounded-xl outline-none transition-colors"
              />
            </div>
          </div>

          <div class="space-y-2">
            <label for="book-options" class="block text-xs uppercase tracking-[0.18em] text-[#9CA3AF]">
              Session Type
            </label>
            <select
              id="book-options"
              v-model="formData.options"
              class="w-full bg-[#08080A] border border-white/10 focus:border-[#D4AF7A] text-[#F5F3EF] px-4 py-3.5 rounded-xl outline-none transition-colors cursor-pointer"
            >
              <option value="" disabled>Select session type</option>
              <option value="Portrait">Portrait</option>
              <option value="Event">Event</option>
              <option value="Wedding">Wedding</option>
              <option value="Birthday">Birthday</option>
              <option value="Photoshoot">Photoshoot</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div class="space-y-2">
            <label for="book-notes" class="block text-xs uppercase tracking-[0.18em] text-[#9CA3AF]">
              Additional Notes
            </label>
            <textarea
              id="book-notes"
              v-model="formData.notes"
              rows="4"
              placeholder="Tell me about your vision, location preferences, or special requests..."
              class="w-full bg-[#08080A] border border-white/10 focus:border-[#D4AF7A] text-[#F5F3EF] placeholder-[#4B5563] px-4 py-3.5 rounded-xl outline-none transition-colors resize-none"
            ></textarea>
          </div>

          <div class="pt-4 flex flex-col items-center gap-4">
            <button
              type="submit"
              :disabled="isSending"
              class="px-10 py-4 text-xs uppercase tracking-[0.2em] font-semibold bg-[#D4AF7A] text-[#08080A] hover:bg-[#E2C293] rounded-full transition-all duration-300 hover:shadow-[0_0_28px_rgba(212,175,122,0.28)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {{ isSending ? "Sending Request..." : "Request Booking" }}
            </button>
            <p class="text-xs text-[#9CA3AF]">
              I'll review your booking and confirm availability within 24 hours.
            </p>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>
