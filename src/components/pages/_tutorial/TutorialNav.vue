<script setup lang="ts">
import { useRoute } from "vue-router";

const route = useRoute();

// 定義導航連結
const links = [
  {
    path: "/_tutorial/intro",
    activePath: ["/_tutorial/intro", "/_tutorial/intro_view"],
    label: "遊戲說明"
  },
  { path: "/_tutorial/interface", label: "介面操作" },
  { path: "/_tutorial/vip", label: "VIP介紹" },
  { path: "/_tutorial/level", label: "等級介紹" }
];
</script>

<template>
  <div class="container-link">
    <router-link
      v-for="link in links"
      :key="link.path"
      :to="link.path"
      :class="{
        'is-active':
          link.activePath?.includes(route.path) || link.path === route.path
      }"
    >
      {{ link.label }}
    </router-link>
  </div>
</template>

<style scoped>
/* 這裡是你的樣式 */
</style>
