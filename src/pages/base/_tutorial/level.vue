<script setup lang="ts">
// 📌 [1] 頁面元件 (Pages)
import ContainerTitle from "@/components/common/ContainerTitle.vue";
import TutorialNav from "@/components/pages/_tutorial/TutorialNav.vue"; // 導覽列元件

// 📌 [2] 公用函式 (Utils)
// import { getImageUrl } from "@/utils/getImageUrl";
</script>
》
<template>
  <div class="container-content">
    <ContainerTitle
      imgDesktop="title-teach.png"
      imgMobile="title-teach-m.png"
    />
    <TutorialNav />

    <div class="container-frame frame-style">
      <div class="container-bg">
        <div class="container-article">{等級介紹}等待畫面中</div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss"></style>
