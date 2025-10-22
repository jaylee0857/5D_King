<script setup lang="ts">
import ContainerTitle from "@/components/common/ContainerTitle.vue"; // 頁面標題元件
import TutorialNav from "@/components/pages/_tutorial/TutorialNav.vue"; // 導覽列元件
import { useGameStore } from "@/store/game.store";

const GAME_NAME_MAP = {
  new: "熱門",
  scratchGame: "刮刮樂",
  slotGame: "老虎機",
  specialGame: "特殊",
  mmo: "多人"
};

const gameStore = useGameStore(); // 取得遊戲 store

const setActiveTab = (category: string) => {
  gameStore.selectedCategory = category;
};

const init = () => {
  gameStore.getGamesList();
};

init();
</script>

<template>
  <div class="container-content">
    <!-- 頁面標題 -->
    <ContainerTitle
      imgDesktop="title-teach.png"
      imgMobile="title-teach-m.png"
    />

    <!-- 導覽列 -->
    <TutorialNav />

    <div class="container-frame frame-style">
      <!-- Tabs 切換 -->
      <div class="tabs-wrap">
        <div class="tabs-overflow">
          <div class="tabs-list">
            <button
              v-for="category in gameStore.categoryList"
              :key="category"
              class="btn-base btn-gray-lg"
              :class="{ 'is-active': gameStore.selectedCategory === category }"
              @click="setActiveTab(category)"
            >
              <span>{{ GAME_NAME_MAP[category] }}</span>
              <b></b>
            </button>
          </div>
        </div>
      </div>

      <!-- 遊戲清單 -->
      <div class="intro-wrap">
        <div class="intro-list">
          <div
            v-for="game in gameStore.selectCategoryList"
            :key="game.gameID"
            class="intro-item"
          >
            <router-link
              :to="{
                path: '/_tutorial/intro_view',
                query: { id: game.gameID, category: gameStore.selectedCategory }
              }"
            >
              <img :src="game.iconImage" v-img-fallback alt="遊戲圖示" />
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
// 若需補充樣式可放這裡
</style>
