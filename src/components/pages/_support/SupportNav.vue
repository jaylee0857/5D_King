<script setup lang="ts">
import { useRoute } from "vue-router";

const route = useRoute();

// 定義導航連結
const links = [
  { path: "/_support/contact", label: "意見回饋" },
  { path: "/_support/faq", label: "常見問題" },
  { path: "/_support/rules", label: "相關規範" },
  { path: "/_support/suspensionList", label: "停權名單" }
];
</script>

<template>
  <div class="container-link">
    <router-link
      v-for="link in links"
      :key="link.path"
      :to="link.path"
      :class="{ 'is-active': route.path === link.path }"
    >
      {{ link.label }}
    </router-link>
  </div>
</template>
