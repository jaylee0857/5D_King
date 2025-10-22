<script setup lang="ts">
// 📌 [1] 頁面元件 (Pages)
import ContainerTitle from "@/components/common/ContainerTitle.vue";
import NewsNav from "@/components/pages/_news/NewsNav.vue"; // 導覽列元件

// 📌 [2] 公用函式 (Utils)
// import { getImageUrl } from "@/utils/getImageUrl";
</script>

<template>
  <div class="container-content">
    <ContainerTitle imgDesktop="title-news.png" imgMobile="title-news-m.png" />
    <NewsNav />
    <div class="news-wrap frame-style">
      <div class="news-bg">
        <div class="news-list">
          <div class="container-article">{促銷公告}等待畫面中</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss"></style>
