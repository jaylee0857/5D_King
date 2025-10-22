import { GameModal, CategoryGameObject } from "@/models/game.modal";
import { getGames } from "@/apis/game.api"; // 載入 API 方法
import { GamesAdapterService } from "@/adapters/game.adapter";
import { isEmpty } from "ramda";

export const useGameStore = defineStore("game", () => {
  const categoryList = ref<string[]>([]);
  const selectedCategory = ref<string>("");
  const originalGames = ref<CategoryGameObject>({});
  const selectCategoryList = computed(() => {
    if (!selectedCategory.value) {
      return [];
    }
    return originalGames.value[selectedCategory.value];
  });

  const getGamesList = async () => {
    if (!isEmpty(originalGames.value)) return;
    return getGames().then((res) => {
      if (res.errorCode === 0) {
        originalGames.value = GamesAdapterService.adapt(res.data);
        categoryList.value = Object.keys(res.data);
        selectedCategory.value = categoryList.value[0];
      }
    });
  };

  // 被選中的遊戲說明'
  const selectedGames = ref<GameModal | null>(null);
  const selectedTab = ref<string>("new");
  return {
    originalGames,
    selectedGames,
    selectedTab,
    categoryList,
    selectedCategory,
    selectCategoryList,
    getGamesList
  };
});
