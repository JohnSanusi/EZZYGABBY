<script setup lang="ts">
import { reactive, ref } from "vue";
import { push, Notification } from "notivue";
import { useContactForm } from "~/composables/useContactForm";

const isSending = ref(false);
const formData = reactive({
  name: "",
  email: "",
  subject: "",
  message: "",
});
const { sendContactForm } = useContactForm();

const submitForm = async () => {
  const contactForm = { ...formData };

  if (
    !contactForm.name ||
    !contactForm.email ||
    !contactForm.subject ||
    !contactForm.message
  ) {
    push.warning("Please fill all fields");
    return;
  }

  isSending.value = true;
  try {
    await sendContactForm(contactForm);
    push.success({
      title: "Message Sent",
      message: "Thanks for reaching out — I'll reply shortly",
    });

    formData.name = "";
    formData.email = "";
    formData.subject = "";
    formData.message = "";
  } catch {
    push.error({
      title: "Failed to send",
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

  <section id="contact" class="relative py-24 lg:py-32 bg-[#0B0B0E] border-t border-white/[0.05]">
    <div class="max-w-7xl mx-auto px-6 lg:px-10">
      <!-- Header -->
      <div v-reveal class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div class="space-y-4">
          <div class="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#D4AF7A]">
            <span>05</span>
            <span class="w-8 h-px bg-[#D4AF7A]/60"></span>
            <span>Inquiries</span>
          </div>
          <h2 class="font-display text-4xl sm:text-5xl font-medium text-[#F5F3EF]">
            Let's Create Together
          </h2>
        </div>
        <p class="text-sm sm:text-base text-[#9CA3AF] max-w-md">
          Have a project, destination wedding, or creative collaboration in mind? Drop a message below.
        </p>
      </div>

      <!-- Contact Grid -->
      <div class="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <!-- Map & Details -->
        <div v-reveal class="lg:col-span-5 space-y-6">
          <div class="relative rounded-2xl overflow-hidden border border-white/[0.08] h-80 lg:h-96 bg-[#111114]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2481.30397185467!2d0.013513675659954686!3d51.54432490800638!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a790e74668ad%3A0xf3d940cee7894474!2s170%20Romford%20Rd%2C%20London%20E7%209HY%2C%20UK!5e0!3m2!1sen!2sng!4v1749157072908!5m2!1sen!2sng"
              width="100%"
              height="100%"
              style="border: 0"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              title="EzzyGabby Studio Location"
              class="grayscale contrast-125 opacity-80 hover:opacity-100 hover:grayscale-0 transition-all duration-500"
            ></iframe>
          </div>

          <div class="grid sm:grid-cols-2 gap-4">
            <div class="p-6 rounded-2xl bg-[#111114] border border-white/[0.07]">
              <span class="text-[10px] uppercase tracking-[0.22em] text-[#D4AF7A]">Studio</span>
              <p class="text-sm text-[#F5F3EF] mt-2 leading-relaxed">
                170 Romford Rd, London E7 9HY, UK
              </p>
            </div>
            <div class="p-6 rounded-2xl bg-[#111114] border border-white/[0.07]">
              <span class="text-[10px] uppercase tracking-[0.22em] text-[#D4AF7A]">Response</span>
              <p class="text-sm text-[#F5F3EF] mt-2 leading-relaxed">
                Within 24 hours
              </p>
            </div>
          </div>
        </div>

        <!-- Form -->
        <form
          v-reveal="120"
          @submit.prevent="submitForm"
          class="lg:col-span-7 p-8 sm:p-10 rounded-2xl bg-[#111114] border border-white/[0.08] space-y-6"
        >
          <div class="grid sm:grid-cols-2 gap-6">
            <div class="space-y-2">
              <label for="contact-name" class="block text-xs uppercase tracking-[0.18em] text-[#9CA3AF]">
                Full Name
              </label>
              <input
                id="contact-name"
                v-model="formData.name"
                type="text"
                placeholder="John Doe"
                class="w-full bg-[#08080A] border border-white/10 focus:border-[#D4AF7A] text-[#F5F3EF] placeholder-[#4B5563] px-4 py-3.5 rounded-xl outline-none transition-colors"
              />
            </div>

            <div class="space-y-2">
              <label for="contact-email" class="block text-xs uppercase tracking-[0.18em] text-[#9CA3AF]">
                Email Address
              </label>
              <input
                id="contact-email"
                v-model="formData.email"
                type="email"
                placeholder="johndoe@gmail.com"
                class="w-full bg-[#08080A] border border-white/10 focus:border-[#D4AF7A] text-[#F5F3EF] placeholder-[#4B5563] px-4 py-3.5 rounded-xl outline-none transition-colors"
              />
            </div>
          </div>

          <div class="space-y-2">
            <label for="contact-subject" class="block text-xs uppercase tracking-[0.18em] text-[#9CA3AF]">
              Subject
            </label>
            <input
              id="contact-subject"
              v-model="formData.subject"
              type="text"
              placeholder="What's this about?"
              class="w-full bg-[#08080A] border border-white/10 focus:border-[#D4AF7A] text-[#F5F3EF] placeholder-[#4B5563] px-4 py-3.5 rounded-xl outline-none transition-colors"
            />
          </div>

          <div class="space-y-2">
            <label for="contact-message" class="block text-xs uppercase tracking-[0.18em] text-[#9CA3AF]">
              Message
            </label>
            <textarea
              id="contact-message"
              v-model="formData.message"
              rows="5"
              placeholder="Share the details of your shoot or event..."
              class="w-full bg-[#08080A] border border-white/10 focus:border-[#D4AF7A] text-[#F5F3EF] placeholder-[#4B5563] px-4 py-3.5 rounded-xl outline-none transition-colors resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            :disabled="isSending"
            class="w-full sm:w-auto px-9 py-4 text-xs uppercase tracking-[0.2em] font-semibold bg-[#D4AF7A] text-[#08080A] hover:bg-[#E2C293] rounded-full transition-all duration-300 hover:shadow-[0_0_28px_rgba(212,175,122,0.28)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {{ isSending ? "Sending..." : "Send Message" }}
          </button>
        </form>
      </div>
    </div>
  </section>
</template>
