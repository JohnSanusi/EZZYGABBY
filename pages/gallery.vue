<script setup lang="ts">
useHead({
  title: "Portfolio | EzzyGabby Photography",
  meta: [
    {
      name: "description",
      content:
        "Explore weddings, portraits, birthdays, and event photography by EzzyGabby Photography.",
    },
  ],
});
</script>

<template>
  <Navbar />
  <main class="min-h-screen bg-[#08080A]">
    <Gallery />
  </main>
  <Footer />
</template>
