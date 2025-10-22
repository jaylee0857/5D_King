<script setup lang="ts">
import { ref, defineExpose } from "vue";
import { getImageUrl } from "@/utils/getImageUrl";

const footer = ref<HTMLElement | null>(null);

// 讓 `Layout.vue` 可存取 `footer`
defineExpose({ footer });
</script>

<template>
  <footer ref="footer" class="footer-wrap">
    <div class="footer-center">
      <img class="footer-logo" :src="getImageUrl('logo-icon.png')" />

      <div class="footer-top">
        <div class="footer-head">
          <router-link to="_support/rules">相關規範</router-link>
          <span>|</span>
          <router-link to="/_support/contact" class="footer-head--use"
            >聯絡我們</router-link
          >
        </div>
        <div class="footer-main">
          <div class="footer-text">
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
          <div class="footer-bottom">
            <div class="footer-info">
              <p>例行維護時間 星期三 09：00 ~ 12：00</p>
              <div class="footer-email">
                <img :src="getImageUrl('email-icon.png')" alt="" />
                <a href="mailto:support@5dking888.com.tw"
                  >support@5dking888.com.tw</a
                >
              </div>
            </div>
            <img class="footer-bottom--img" :src="getImageUrl('r18.png')" />
          </div>
        </div>
      </div>

      <div class="footer-info for-mobile">
        <p>例行維護時間 星期三 09：00 ~ 12：00</p>
        <p>
          電子信箱：
          <a href="mailto:support@5dking888.com.tw">support@5dking888.com.tw</a>
        </p>
      </div>
    </div>
    <a class="footer-head">
      Copyright ©2025 無敵王科技 Wu Di King Co., Ltd. All rights reserved
    </a>
  </footer>
</template>
