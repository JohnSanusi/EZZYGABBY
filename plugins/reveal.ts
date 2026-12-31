import type { DirectiveBinding } from "vue";

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive("reveal", {
    getSSRProps() {
      return {};
    },
    mounted(el: HTMLElement, binding: DirectiveBinding<number | undefined>) {
      if (import.meta.server) return;

      const delay = typeof binding.value === "number" ? binding.value : 0;
      if (delay > 0) {
        el.style.transitionDelay = `${delay}ms`;
      }

      if (!el.classList.contains("reveal-scale")) {
        el.classList.add("reveal-item");
      }

      if (
        typeof window === "undefined" ||
        !("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        el.classList.add("is-visible");
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          }
        },
        {
          threshold: 0.08,
          rootMargin: "0px 0px -40px 0px",
        }
      );

      observer.observe(el);
    },
  });
});
