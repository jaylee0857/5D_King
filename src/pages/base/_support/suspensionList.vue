<script setup lang="ts">
// 📌 [1] 頁面元件 (Pages)
import ContainerTitle from "@/components/common/ContainerTitle.vue";
import SupportNav from "@/components/pages/_support/SupportNav.vue";

// 📌 [2] 公用函式 (Utils)
// import { getImageUrl } from "@/utils/getImageUrl";
</script>
》
<template>
  <div class="container-content">
    <ContainerTitle
      imgDesktop="title-service.png"
      imgMobile="title-service-m.png"
    />
    <SupportNav />
    <div class="container-frame frame-style">
      <div class="container-bg">
        <div class="container-article">{停權名單}等待畫面中</div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss"></style>
