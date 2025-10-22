<script setup lang="ts">
import { useRoute } from "vue-router";

const route = useRoute();

// 定義導航連結
const links = [
  // { path: "/_deposit/superValue", label: "超值禮包" },
  { path: "/_deposit/deposit", label: "線上購點" },
  { path: "/_deposit/serialNumber", label: "交易紀錄" },
  { path: "/_deposit/introduction", label: "禮包介紹" }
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
