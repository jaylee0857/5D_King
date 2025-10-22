<script setup lang="ts">
// 📌 [1] 頁面元件 (Pages)
import News from "@/components/pages/home/news.vue";
import GameCarousel from "@/components/pages/home/GameCarousel.vue";

// 📌 [2] 公用函式 (Utils)
import { getImageUrl } from "@/utils/getImageUrl";
import { useSystemStore } from "@/store/system.store";

// 📌 [3] Swiper 套件 (外部函式庫)
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { detectDevice } from "@/utils/device";

// import { useModalStore } from "@/store/modal.store";

// const modalStore = useModalStore();
const systemStore = useSystemStore();
// const navigationOptions = ref({} as any);
const navigationOptions = ref<boolean>(false);
const paginationOptions = ref({ clickable: true } as any);
const device = detectDevice();

const downloadUrl = computed(() => {
  switch (device) {
    case "android":
      return systemStore.links.android;
    case "ios":
      return systemStore.links.ios;
    default:
      return systemStore.links.ios;
  }
});
// setTimeout(() => {
//   modalStore.openModal("auth/NewPasswordModal");
// }, 5000);
</script>

<template>
  <div class="index-wrap">
    <!-- <div class="index-mobile">
      <figure>
        <router-link to="/deposit/deposit" class="btn-base btn-blue-lg"
          ><span>立即儲值</span><b></b
        ></router-link>
        <a :href="downloadUrl" class="btn-base btn-blue-lg"
          ><span>立即下載</span><b></b
        ></a>
      </figure>
      <ul>
        <li>
          <a :href="systemStore.links.facebook" target="_blank">
            <img :src="getImageUrl('icon-facebook.png')" alt="" />
          </a>
        </li>
        <li>
          <a :href="systemStore.links.instagram" target="_blank">
            <img :src="getImageUrl('icon-instagram.png')" alt="" />
          </a>
        </li>
        <li>
          <a :href="systemStore.links.youtube" target="_blank">
            <img :src="getImageUrl('icon-youtube.png')" alt="" />
          </a>
        </li>
        <li>
          <a :href="systemStore.links.line" target="_blank">
            <img :src="getImageUrl('icon-line.png')" alt="" />
          </a>
        </li>
        <li>
          <a :href="systemStore.links.tiktok" target="_blank">
            <img :src="getImageUrl('icon-tiktok.png')" alt="" />
          </a>
        </li>
      </ul>
    </div> -->
    <div class="index-block index-block--swiper">
      <!-- slider -->
      <div class="index-slider-wrap">
        <swiper
          class="index-slider-main"
          :modules="[Navigation, Pagination, Autoplay]"
          :slides-per-view="1"
          :space-between="10"
          :loop="true"
          :autoplay="
            {
              delay: 3000
            } as any
          "
          :navigation="navigationOptions"
          :pagination="paginationOptions"
        >
          <swiper-slide>
            <figure
              :style="`background-image: url(${getImageUrl('example/slider01.jpg')})`"
            ></figure>
          </swiper-slide>
          <swiper-slide>
            <figure
              :style="`background-image: url(${getImageUrl('example/slider02.jpg')})`"
            ></figure>
          </swiper-slide>
          <swiper-slide>
            <figure
              :style="`background-image: url(${getImageUrl('example/slider02.jpg')})`"
            ></figure>
          </swiper-slide>
        </swiper>
      </div>
      <!-- news -->
      <News></News>
    </div>
    <div class="index-block">
      <!-- hot game -->
      <GameCarousel />
    </div>
  </div>
</template>

<style lang="scss" scoped></style>
