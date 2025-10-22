<script setup lang="ts">
import { useRoute } from "vue-router";

const route = useRoute();

// 定義導航連結
const links = [
  { path: "/_news/news", label: "全部公告" },
  { path: "/_news/activity", label: "活動公告" },
  { path: "/_news/promotional", label: "促銷公告" },
  { path: "/_news/system", label: "系統公告" }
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
