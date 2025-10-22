<script setup lang="ts">
import { getImageUrl } from "@/utils/getImageUrl";
import { useSystemStore } from "@/store/system.store";

const systemStore = useSystemStore();

const urls = computed(() => systemStore.links);

const activeMenu = ref<string | null>(null);

// 🔹 切換子選單（會員、新手、客服）
const toggleSubMenu = (menu: string) => {
  activeMenu.value = activeMenu.value === menu ? null : menu;
};

defineProps<{ isActive: boolean }>();
const emit = defineEmits(["toggleMenu"]);
</script>

<template>
  <menu class="menu-wrap" :class="{ 'is-active': isActive }">
    <div class="menu-main">
      <div class="menu-overflow">
        <div class="menu-list">
          <ul>
            <!-- 首頁 -->
            <li>
              <router-link @click="emit('toggleMenu')" to="/" class="menu-logo">
                <img :src="getImageUrl('logo.png')" alt="Logo" />
              </router-link>
            </li>

            <!-- 儲值專區 -->

            <li :class="{ 'is-toggle': activeMenu === 'deposit' }">
              <button @click="toggleSubMenu('deposit')">儲值專區</button>
              <div class="menu-sub">
                <router-link @click="emit('toggleMenu')" to="/_deposit/deposit"
                  >超值禮包</router-link
                >
                <router-link @click="emit('toggleMenu')" to="/_deposit/deposit"
                  >贈禮</router-link
                >
                <router-link
                  @click="emit('toggleMenu')"
                  to="/_deposit/serialNumber"
                  >交易紀錄</router-link
                >
                <router-link
                  @click="emit('toggleMenu')"
                  to="/_deposit/introduction"
                  >禮包介紹</router-link
                >
              </div>
            </li>

            <!-- 最新公告 -->
            <li :class="{ 'is-toggle': activeMenu === 'news' }">
              <button @click="toggleSubMenu('news')">最新公告</button>
              <div class="menu-sub">
                <router-link @click="emit('toggleMenu')" to="/_news/news"
                  >最新公告</router-link
                >
                <router-link @click="emit('toggleMenu')" to="/_news/activity"
                  >活動公告</router-link
                >
                <router-link @click="emit('toggleMenu')" to="/_news/promotional"
                  >促銷公告</router-link
                >
                <router-link @click="emit('toggleMenu')" to="/_news/system"
                  >系統公告</router-link
                >
              </div>
            </li>
            <!-- 會員專區 -->
            <li :class="{ 'is-toggle': activeMenu === 'member' }">
              <button @click="toggleSubMenu('member')">會員專區</button>
              <div class="menu-sub">
                <router-link @click="emit('toggleMenu')" to="/_member/personal"
                  >個人資訊</router-link
                >
                <router-link @click="emit('toggleMenu')" to="/_member/give"
                  >贈禮</router-link
                >
                <router-link
                  @click="emit('toggleMenu')"
                  to="/_member/transaction"
                  >交易記錄</router-link
                >
                <router-link @click="emit('toggleMenu')" to="/_member/bigPrize"
                  >大獎時刻</router-link
                >
              </div>
            </li>

            <!-- 新手教學 -->
            <li :class="{ 'is-toggle': activeMenu === 'tutorial' }">
              <button @click="toggleSubMenu('tutorial')">新手教學</button>
              <div class="menu-sub">
                <router-link @click="emit('toggleMenu')" to="/_tutorial/intro"
                  >遊戲說明</router-link
                >
                <router-link
                  @click="emit('toggleMenu')"
                  to="/_tutorial/interface"
                  >介面操作</router-link
                >
                <router-link @click="emit('toggleMenu')" to="/_tutorial/vip"
                  >VIP介紹</router-link
                >
                <router-link @click="emit('toggleMenu')" to="/_tutorial/level"
                  >等級介紹</router-link
                >
              </div>
            </li>

            <!-- 客服中心 -->
            <li :class="{ 'is-toggle': activeMenu === 'support' }">
              <button @click="toggleSubMenu('support')">客服中心</button>
              <div class="menu-sub">
                <router-link @click="emit('toggleMenu')" to="/_support/contact"
                  >意見回饋</router-link
                >
                <router-link @click="emit('toggleMenu')" to="/_support/faq"
                  >常見問題</router-link
                >
                <router-link @click="emit('toggleMenu')" to="/_support/rules"
                  >相關規範</router-link
                >
                <router-link
                  @click="emit('toggleMenu')"
                  to="/_support/suspensionList"
                  >停權名單</router-link
                >
              </div>
            </li>
          </ul>
        </div>
        <div class="menu-bottom">
          <img :src="getImageUrl('logo-icon.png')" alt="" />
          <div class="mobile-footer-link">
            <ul>
              <li>
                <a :href="urls.facebook" target="_blank">
                  <img :src="getImageUrl('icon-facebook.png')" alt="Facebook" />
                </a>
              </li>
              <li>
                <a :href="urls.instagram" target="_blank">
                  <img
                    :src="getImageUrl('icon-instagram.png')"
                    alt="Instagram"
                  />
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
          <p>
            Copyright ©2025 無敵王科技 Wu Di King Co., Ltd. All rights reserved
          </p>
        </div>
      </div>
      <button class="menu-close" @click="emit('toggleMenu')"></button>
    </div>
    <div class="menu-mask" @click="emit('toggleMenu')"></div>
  </menu>
</template>
