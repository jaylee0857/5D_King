<script setup lang="ts">
// 📌 [1] 頁面元件 (Pages)
import ContainerTitle from "@/components/common/ContainerTitle.vue";
import MemberNav from "@/components/pages/_member/MemberNav.vue";

// 📌 [2] 公用函式 (Utils)
// import { getImageUrl } from "@/utils/getImageUrl";
</script>
》
<template>
  <div class="container-content">
    <ContainerTitle
      imgDesktop="title-member.png"
      imgMobile="title-member-m.png"
    />
    <MemberNav />
    <div class="container-frame frame-style">
      <div class="container-bg">
        <div class="container-article">{大獎時刻}等待畫面中</div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss"></style>
