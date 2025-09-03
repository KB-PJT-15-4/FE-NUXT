<template>
  <div class="relative w-full max-w-[390px] mx-auto bg-white">
    <header class="fixed top-0 left-0 w-full z-50 flex justify-center"></header>

    <main
      ref="mainRef"
      :class="
        cn(
          isShowFooter ? 'pb-[100px]' : 'pb-[30px]',
          'bg-[#F9FAFB] h-[100dvh] pt-[55px] overflow-y-auto m-auto flex flex-col gap-3 justify-start items-center px-5'
        )
      "
    >
      <slot />
    </main>

    <footer
      v-if="isShowFooter"
      class="fixed bottom-0 left-0 w-full z-50 flex justify-center"
    ></footer>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { useRoute } from "vue-router";
import { cn } from "../lib/utils";
const route = useRoute();
const mainRef = ref<HTMLElement | null>(null);

const isShowFooter = computed(() => route.meta?.footer === true);
</script>
