<script setup lang="ts">
import { useRoute } from "vue-router";

const route = useRoute();

// 定義導航連結
const links = [
  { path: "/_member/personal", label: "個人資訊" },
  { path: "/_member/give", label: "贈禮" },
  { path: "/_member/transaction", label: "交易記錄" },
  { path: "/_member/bigPrize", label: "大獎時刻" }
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
