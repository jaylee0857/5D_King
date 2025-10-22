<script setup lang="ts">
import { getImageUrl } from "@/utils/getImageUrl";
import { useSystemStore } from "@/store/system.store";
import { detectDevice } from "@/utils/device";

const systemStore = useSystemStore();
const mobileFooter = ref<HTMLElement | null>(null);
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
const urls = computed(() => systemStore.links);
const init = () => {
  systemStore.getLinks();
};

init();
// 讓 `Layout.vue` 可存取 `mobileFooter`
defineExpose({ mobileFooter });
</script>

<template>
  <!-- <footer ref="mobileFooter" class="mobile-footer">
    <a :href="downloadUrl" target="_blank"></a>
    <ul>
      <li><span class="android"></span></li>
      <li><span class="ios"></span></li>
    </ul>
    <h2>立即下載</h2>
  </footer> -->
  <footer ref="mobileFooter" class="mobile-footer">
    <div class="mobile-footer-center">
      <!-- 社群連結 -->
      <div class="mobile-footer-link">
        <ul>
          <li>
            <a :href="urls.facebook" target="_blank">
              <img :src="getImageUrl('icon-facebook.png')" alt="Facebook" />
            </a>
          </li>
          <li>
            <a :href="urls.instagram" target="_blank">
              <img :src="getImageUrl('icon-instagram.png')" alt="Instagram" />
            </a>
          </li>
          <li>
            <a :href="urls.youtube" target="_blank">
              <img :src="getImageUrl('icon-youtube.png')" alt="YouTube" />
            </a>
          </li>
          <li>
            <a :href="urls.line" target="_blank">
              <img :src="getImageUrl('icon-line.png')" alt="LINE" />
            </a>
          </li>
          <li>
            <a :href="urls.tiktok" target="_blank">
              <img :src="getImageUrl('icon-tiktok.png')" alt="TikTok" />
            </a>
          </li>
          <li>
            <a href="https://www.threads.net/?hl=zh-tw" target="_blank">
              <img :src="getImageUrl('icon-t.png')" alt="TikTok" />
            </a>
          </li>
        </ul>
      </div>

      <img :src="getImageUrl('logo-icon.png')" />
      <div class="mobile-footer-bottom">
        <div class="mobile-footer-info">
          <p>例行維護時間 星期三 09：00 ~ 12：00</p>
          <div class="footer-email">
            <img :src="getImageUrl('email-icon.png')" alt="" />
            <a href="mailto:support@5dking888.com.tw"
              >support@5dking888.com.tw</a
            >
          </div>
        </div>
        <img class="mobile-footer-bottom--img" :src="getImageUrl('r18.png')" />
      </div>
      <div class="footer-top">
        <div class="mobile-footer-head">
          <router-link to="_support/rules">相關規範</router-link>
          <span>|</span>
          <router-link to="/_support/contact" class="footer-head--use"
            >聯絡我們</router-link
          >
        </div>
        <div class="footer-main">
          <div class="mobile-footer-text">
            <p>
              ※
              遊戲為免費使用，遊戲內另提供購買虛擬遊戲幣、物品等付費服務。請注意遊戲時間，避免沉迷。
            </p>
            <p>
              ※
              本遊戲提供之機會中獎商品，消費者購買或參加活動不代表即可獲得特定商品。
            </p>
            <p>
              ※
              本遊戲情節涉及棋牌益智及娛樂，非現金交易賭博，使用者請勿進行非法遊戲幣交易。
            </p>
          </div>
        </div>
        <a class="mobile-footer-mark">
          Copyright ©2025 無敵王科技 Wu Di King Co., Ltd. All rights reserved
        </a>
      </div>
    </div>
  </footer>
</template>
