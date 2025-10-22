<script setup lang="ts">
import { getImageUrl } from "@/utils/getImageUrl";
import { getDownloadUrl } from "@/utils/downloadUrl";
const downloadUrl = computed(() => getDownloadUrl());
</script>
<template>
  <figure class="mb-logo-wrap">
    <div class="mb-logo-wrap--box" ref="logoRef">
      <router-link to="_deposit/deposit">
        <img :src="getImageUrl('kv_btn01.png')" alt="Logo" />
      </router-link>
      <a :href="downloadUrl">
        <img :src="getImageUrl('kv_btn02.png')" alt="Logo" />
      </a>
    </div>
  </figure>
</template>
