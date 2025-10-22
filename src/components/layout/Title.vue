<script setup lang="ts">
import { getImageUrl } from "@/utils/getImageUrl";
import { getDownloadUrl } from "@/utils/downloadUrl";
const downloadUrl = computed(() => getDownloadUrl());
</script>
<template>
  <figure class="logo-wrap">
    <div class="logo-wrap--box">
      <img class="logo-wrap--logo" :src="getImageUrl('logo.png')" alt="" />
      <img :src="getImageUrl('title-sloagan.png')" alt="" />
      <div class="logo-wrap--block">
        <router-link to="_deposit/deposit">
          <img :src="getImageUrl('kv_btn01.png')" alt="Logo" />
        </router-link>
        <a :href="downloadUrl">
          <img :src="getImageUrl('kv_btn02.png')" alt="Logo" />
        </a>
      </div>
    </div>

    <img class="logo-wrap--person" :src="getImageUrl('nina.png')" alt="" />
  </figure>
</template>
