<script setup lang="ts">
import { defineProps } from "vue";
import { getImageUrl } from "@/utils/getImageUrl";

// 定義 props，允許父元件傳入不同的圖片名稱
const props = defineProps<{
  imgDesktop: string; // 桌機版圖片名稱
  imgMobile: string; // 行動版圖片名稱
}>();
</script>

<template>
  <div class="container-title">
    <img :src="getImageUrl(props.imgDesktop)" alt="Desktop Title" />
    <img :src="getImageUrl(props.imgMobile)" alt="Mobile Title" />
  </div>
</template>
