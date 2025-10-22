<script setup lang="ts">
import { getImageUrl } from "@/utils/getImageUrl";
import { useSystemStore } from "@/store/system.store";
import { detectDevice } from "@/utils/device";

const systemStore = useSystemStore();
const mobileFooter = ref<HTMLElement | null>(null);
const device = detectDevice();
const downloadUrl = computed(() => {
  switch (device) {
    case "android":
      return systemStore.links.android;
    case "ios":
      return systemStore.links.ios;
    default:
      return systemStore.links.ios;
  }
});

// 讓 `Layout.vue` 可存取 `mobileFooter`
defineExpose({ mobileFooter });
</script>

<template>
  <footer ref="mobileFooter" class="mobile-downloadFooter">
    <router-link to="_deposit/deposit">
      <img :src="getImageUrl('topup-btn.png')" alt="Logo" />
    </router-link>
    <a :href="downloadUrl">
      <img :src="getImageUrl('download-btn.png')" alt="Logo" />
    </a>
  </footer>
</template>
