<script setup lang="ts">
import { getImageUrl } from "@/utils/getImageUrl";
import { GameModal } from "@/models/game.modal";
import { storeToRefs } from "pinia";
import { useGameStore } from "@/store/game.store";
import { FAKE_HOT_GAME_LIST, GAME_BG_IMG_MAP } from "@/contants/game";
import SwiperDetection from "@/components/common/swiperDetection.vue";
import { useRouter } from "vue-router";
import { ref, computed, watch } from "vue";

const router = useRouter();
// Store 設定
const gameStore = useGameStore(); // 取得遊戲 modal 的 store
const { selectedGames } = storeToRefs(gameStore); // 使用 store 中的選取遊戲
// ✅ 遊戲清單（只取 new）
const games = computed(() => gameStore.originalGames["new"] || []);

// ✅ 當前選中的 gameID（初始化為 null，等載入完成再設）
const selectedGameId = ref<string | null>(null);

// ✅ 當前輪播索引
const currentIndex = ref<number>(0);

// ✅ 輪播卡片寬度與間距
const itemWidth = 224;
const spacing = 30;

// 當前拖曳的距離 (用於拖曳動畫效果)
const currentDragDistance = ref<number>(0);

// 是否正在執行轉場動畫
const isTransitioning = ref<boolean>(false);

const MOVE_DISTANCE = 40; // 滑動距離

// ✅ 載入 new 遊戲資料
const fetchGame = async () => {
  await gameStore.getGamesList();
  const rocket = games.value.find((item) => item.gameID === 7006);
  selectedGameId.value = rocket
    ? rocket.gameID.toString()
    : games.value[0].gameID.toString();

  // ✅ 初始時讓第一筆資料顯示在中間
  if (selectedGameId.value) {
    const index = games.value.findIndex(
      (g) => g.gameID.toString() === selectedGameId.value
    );
    currentIndex.value = (index - 1 + games.value.length) % games.value.length;
  }
};

// ✅ 計算當前選中的遊戲物件
const selectedGame = computed<GameModal>(() => {
  return (
    games.value.find(
      (game) => game.gameID.toString() === selectedGameId.value
    ) || ({} as GameModal)
  );
});

const errorGameBg = computed(() => {
  return (
    GAME_BG_IMG_MAP[selectedGame.value.gameID] ||
    getImageUrl("example/game2.jpg")
  );
});

// ✅ 計算輪播項目樣式（動畫）
const getItemStyle = (index: number) => {
  const total = games.value.length;
  const pos = (index - currentIndex.value + total) % total;
  const offset = itemWidth + spacing;

  // 基本定位
  let transform = "";
  let scale = 1;
  let zIndex = 1;

  if (pos === 0) {
    transform = `translateX(${-offset}px)`;
    scale = 1;
    zIndex = 1;
  } else if (pos === 1) {
    transform = `translateX(0)`;
    scale = 1.3;
    zIndex = 2;
  } else if (pos === 2) {
    transform = `translateX(${offset}px)`;
    scale = 1;
    zIndex = 1;
  } else {
    transform = `translateX(0)`;
    scale = 0;
    zIndex = 0;
  }

  // 如果正在拖曳，則對三個可見項目應用拖曳位移
  if (currentDragDistance.value !== 0 && !isTransitioning.value) {
    if (pos === 0 || pos === 1 || pos === 2) {
      // 獲取螢幕寬度
      const screenWidth = window.innerWidth;

      // 計算最大允許位移（螢幕寬度的40%）
      const maxDragDistance = screenWidth * (MOVE_DISTANCE / 100);

      // 限制拖曳距離在最大範圍內
      let limitedDragDistance = currentDragDistance.value;

      // 如果超過最大位移，則限制在最大位移範圍內
      if (Math.abs(limitedDragDistance) > maxDragDistance) {
        limitedDragDistance = Math.sign(limitedDragDistance) * maxDragDistance;
      }

      transform = `${transform.split(" ")[0]} translateX(${limitedDragDistance}px)`;
    }
  }

  return {
    transform: `${transform} scale(${scale})`,
    zIndex,
    transition: isTransitioning.value ? "transform 0.3s ease" : "none"
  };
};

// ✅ select 下拉變更時同步輪播位置與 store
watch(selectedGameId, (newId) => {
  const index = games.value.findIndex((g) => g.gameID.toString() === newId);
  if (index !== -1) {
    // ✅ 讓選中的項目顯示在中間
    currentIndex.value = (index - 1 + games.value.length) % games.value.length;

    // ✅ 同步更新 store 中的 selectedGames
    selectedGames.value = games.value[index];
  }
});

const handleGameClick = (game: GameModal) => {
  // 如果正在拖曳，則不觸發點擊
  if (currentDragDistance.value !== 0) return;

  router.push({
    path: "/_tutorial/intro_view",
    query: {
      id: game.gameID?.toString(), // 確保是字串
      category: gameStore.selectedCategory
    }
  });
};

const getItemStatus = (index: number) => {
  const total = games.value.length;
  const pos = (index - currentIndex.value + total) % total;

  if (pos === 1) return "center";
  if (pos === 0) return "left";
  if (pos === 2) return "right";
  return "hidden"; // 其他都隱藏
};

// 處理拖曳事件
const onSwipeDrag = (res) => {
  // 更新當前拖曳距離
  currentDragDistance.value = res.dragDistance;
};

// 處理滑動取消事件
const onSwipeCancel = () => {
  // 設置動畫狀態
  isTransitioning.value = true;

  // 回彈到原位
  currentDragDistance.value = 0;

  // 動畫結束後重置狀態
  setTimeout(() => {
    isTransitioning.value = false;
  }, 300); // 300ms 與 CSS 動畫時間一致
};

const onSwiperLeft = () => {
  // 設置動畫狀態
  isTransitioning.value = true;

  // 重置拖曳距離
  currentDragDistance.value = 0;

  // 滑動到左邊
  currentIndex.value = (currentIndex.value + 1) % games.value.length;

  // 動畫結束後重置狀態
  setTimeout(() => {
    isTransitioning.value = false;
  }, 300);
};

const onSwiperRight = () => {
  // 設置動畫狀態
  isTransitioning.value = true;

  // 重置拖曳距離
  currentDragDistance.value = 0;

  // 滑動到右邊
  currentIndex.value =
    (currentIndex.value - 1 + games.value.length) % games.value.length;

  // 動畫結束後重置狀態
  setTimeout(() => {
    isTransitioning.value = false;
  }, 300);
};

// ✅ 初始化
const init = () => {
  fetchGame();
};
init();
</script>

<template>
  <!-- PC版熱門遊戲 (保持不變) -->
  <div class="index-hotGame-wrap newFrame-style">
    <!-- 標題 -->
    <div class="index-hotGame-main">
      <div class="titleBox">
        <img :src="getImageUrl('games-icon.png')" alt="" />
        <h2>熱門遊戲</h2>
        <h3>HOT GAMES</h3>
      </div>
      <!-- 內容 -->
      <div class="index-hotGame-box">
        <div
          class="index-hotGame-block"
          v-for="(game, index) in games"
          :key="game.gameID"
          @click="handleGameClick(game)"
        >
          <img :src="getImageUrl(`homeGame/homeGame${index + 1}.png`)" alt="" />
          <div>
            <h3>{{ FAKE_HOT_GAME_LIST[index].title }}</h3>
            <p>{{ FAKE_HOT_GAME_LIST[index].description }}</p>
          </div>
        </div>
      </div>
    </div>
    <!-- 查看更多 -->
    <div class="news-bottom">
      <router-link to="/_tutorial/intro">MORE</router-link>
    </div>
  </div>

  <!-- 手機版熱門遊戲 (增強滑動效果) -->
  <div class="mb-hotGame">
    <div class="titleBox">
      <img :src="getImageUrl('games-icon.png')" alt="" />
      <h2>熱門遊戲</h2>
      <h3>HOT GAMES</h3>
    </div>
    <swiper-detection
      @swipe-left="onSwiperLeft"
      @swipe-right="onSwiperRight"
      @swipe-drag="onSwipeDrag"
      @swipe-cancel="onSwipeCancel"
      :use-percentage="true"
      :min-swipe-distance="MOVE_DISTANCE"
      :enable-drag-effect="true"
    >
      <div class="index-hotGame-slider">
        <div class="carousel-container">
          <div class="carousel-top">
            <div class="carousel-main">
              <div class="carousel-track">
                <div
                  v-for="(game, index) in games"
                  :key="game.gameID"
                  class="carousel-item"
                  :style="getItemStyle(index)"
                  @click="handleGameClick(game)"
                >
                  <div class="index-hotGame-block">
                    <img
                      :src="getImageUrl(`homeGame/homeGame${index + 1}.png`)"
                      alt=""
                    />
                    <div
                      class="mask-layer"
                      v-if="getItemStatus(index) !== 'center'"
                    ></div>
                    <div>
                      <h3>{{ FAKE_HOT_GAME_LIST[index].title }}</h3>
                      <p>{{ FAKE_HOT_GAME_LIST[index].description }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </swiper-detection>
    <div class="news-bottom">
      <router-link to="/_tutorial/intro">MORE</router-link>
    </div>
  </div>
</template>

<style scoped>
/* 可以添加一些輔助的過渡動畫樣式 */
.carousel-item {
  will-change: transform;
}
</style>
