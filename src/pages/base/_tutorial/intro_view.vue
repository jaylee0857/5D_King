<script setup lang="ts">
import { useRoute, useRouter } from "vue-router"; // 路由控制
import { useGameStore } from "@/store/game.store";
import ContainerTitle from "@/components/common/ContainerTitle.vue"; // 標題元件
import TutorialNav from "@/components/pages/_tutorial/TutorialNav.vue";
import { GameModal } from "@/models/game.modal"; // 導覽元件

const gameStore = useGameStore(); // 取得遊戲 store
const route = useRoute(); // 取得路由資訊
const router = useRouter(); // 取得路由控制

const gameId = ref(route.query.id as string); // 當前遊戲 ID
const gameCategory = ref(route.query.category as string); // 當前遊戲 ID
// 當前遊戲索引
const currentGameIndex = computed(() => {
  return gameStore.originalGames[gameCategory.value]?.findIndex(
    (game: GameModal) => `${game.gameID}` === gameId.value
  );
});

const isCanPrev = computed(() => {
  return currentGameIndex.value > 0;
}); // 是否可以切換上一個遊戲

const prevGame = computed(() => {
  return gameStore.originalGames[gameCategory.value]?.[
    currentGameIndex.value - 1
  ];
}); // 上一個遊戲資訊

const isCanNext = computed(() => {
  return (
    currentGameIndex.value <
    gameStore.originalGames[gameCategory.value]?.length - 1
  );
}); // 是否可以切換下一個遊戲

const nextGame = computed(() => {
  return gameStore.originalGames[gameCategory.value]?.[
    currentGameIndex.value + 1
  ];
}); // 下一個遊戲資訊

const detail = computed(() => {
  let game = {
    gameID: -1,
    description: "",
    tags: "",
    sort: -1,
    iconImage: "",
    introduceImage: "",
    youtubeLink: "",
    backgroundImage: "",
    tagList: []
  };
  for (const [key, games] of Object.entries(gameStore.originalGames)) {
    if (key === gameCategory.value) {
      game = games.find(
        (game: GameModal) => `${game.gameID}` === gameId.value
      ) as any;
    }
  }
  return game;
}); // 當前遊戲資訊

const goToGame = (gameId: number) => {
  console.log(gameStore.originalGames[gameCategory.value]);
  console.log(currentGameIndex.value, gameId);
  console.log(gameId);
  if (gameId) {
    router.push({
      query: {
        id: gameId,
        category: gameCategory.value
      }
    });
  }
}; // 切換遊戲

const init = () => {
  gameStore.getGamesList();
};
init();

watch(
  () => route.query.id,
  (value) => {
    gameId.value = value as string;
  },
  {
    immediate: true
  }
); // 監聽遊戲 ID 變化
</script>

<template>
  <div class="container-content">
    <ContainerTitle
      imgDesktop="title-teach.png"
      imgMobile="title-teach-m.png"
    />
    <TutorialNav />
    <div class="container-frame frame-style">
      <h1 class="intro-title">
        <div style="color: white">
          {{ detail.description }}
        </div>
      </h1>
      <div class="container-bg no-full">
        <div class="container-article">
          <iframe
            :src="detail.youtubeLink"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
          >
          </iframe>

          <img
            :src="detail.introduceImage"
            alt=""
            style="margin: 0 auto 12px"
          />
        </div>
      </div>
      <div class="container-bottom">
        <div class="pagination">
          <button
            class="prev-page"
            :disabled="!isCanPrev"
            @click="goToGame(prevGame?.gameID)"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 12 12"
              enable-background="new 0 0 12 12"
              xml:space="preserve"
            >
              <path
                d="M7.7,1.7l-3.9,4C3.7,5.8,3.7,5.9,3.7,6c0,0.1,0,0.2,0.1,0.3l3.9,4c0.1,0.1,0.2,0.1,0.2,0.1c0.1,0,0.2,0,0.2-0.1
                                                c0.1-0.1,0.1-0.2,0.1-0.2c0-0.1,0-0.2-0.1-0.2L4.5,6l3.7-3.8C8.3,2.2,8.3,2.1,8.3,2s0-0.2-0.1-0.2C8.1,1.7,8,1.7,7.9,1.7
                                                C7.8,1.7,7.8,1.7,7.7,1.7L7.7,1.7z"
              />
            </svg>
          </button>
          <router-link to="/_tutorial/intro">回列表</router-link>
          <button
            class="next-page"
            :disabled="!isCanNext"
            @click="goToGame(nextGame?.gameID)"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 12 12"
              enable-background="new 0 0 12 12"
              xml:space="preserve"
            >
              <path
                d="M4.3,10.3l3.9-4C8.3,6.2,8.3,6.1,8.3,6c0-0.1,0-0.2-0.1-0.3l-3.9-4C4.2,1.7,4.2,1.7,4.1,1.7c-0.1,0-0.2,0-0.2,0.1
                                                C3.7,1.8,3.7,1.9,3.7,2c0,0.1,0,0.2,0.1,0.2L7.5,6L3.8,9.7C3.7,9.8,3.7,9.9,3.7,10s0,0.2,0.1,0.2s0.2,0.1,0.2,0.1
                                                C4.2,10.3,4.2,10.3,4.3,10.3L4.3,10.3z"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss"></style>
