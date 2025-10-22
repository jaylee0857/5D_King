<script setup lang="ts">
import { ref } from "vue";
import { useModalStore } from "@/store/modal.store";
import { getImageUrl } from "@/utils/getImageUrl";
import { useDialogStore } from "@/store/dialog.store";

import {
  getFavoritePlayerList,
  updateFavoritePlayer,
  getFollowers
} from "@/apis/user.api";
import type {
  FavoritePlayerModel,
  FollowerItemModel
} from "@/models/user.model";
import {
  FavoritePlayerAdapterService,
  followerAdapterService
} from "@/adapters/user.adapter";
const favoriteList = ref<FavoritePlayerModel[]>([]); // 儲存常用名單
const followerList = ref<FollowerItemModel[]>([]); // 關注者資料
// 篩選後的名單（根據搜尋文字模糊比對）
const filteredFavoriteList = computed(() => {
  const keyword = searchText.value.trim().toLowerCase(); // 轉小寫以利不區分大小寫比對
  if (!keyword) return favoriteList.value; // 若沒輸入，回傳全部資料

  return favoriteList.value.filter((item) =>
    item.playerName.toLowerCase().includes(keyword)
  );
});
// 呼叫 API 取得常用名單
const fetchFavoriteList = async () => {
  const res = await getFavoritePlayerList();
  if (res.errorCode === 0) {
    favoriteList.value = FavoritePlayerAdapterService.adaptMany(res.data);
  }
  console.log(favoriteList.value);
};
const fetchFollowers = async () => {
  const res = await getFollowers();
  // 如果成功回傳
  if (res.errorCode === 0) {
    // ✅ 將轉換後的資料存進 followerList
    followerList.value = followerAdapterService.adaptMany(res.data);
    console.log("粉絲資料：", followerList.value);
  }
};
const dialogStore = useDialogStore();
const modalStore = useModalStore();

const searchText = ref("");

// 搜尋功能（暫不處理邏輯）
const onSearch = () => {
  console.log("搜尋關鍵字：", searchText.value);
};

// 點擊刪除按鈕時觸發
const onDelete = (item) => {
  dialogStore.show({
    title: "提示",
    message: [
      `要將 <strong>${item.playerName}</strong>`, // ✅ 可支援 HTML
      "移除常用名單嗎？"
    ],
    confirmText: "移除",
    btnAction: async () => {
      console.log(`${item.playerName} 已被移除`);
      const res = await updateFavoritePlayer({
        targetID: item.playerID,
        status: false
      });
      if (res.errorCode === 0) {
        dialogStore.show({
          title: "提示",
          message: ["已將對象自常用名單移除"]
        });
      } else {
        dialogStore.show({
          title: "錯誤",
          message: [res.errorMessage || "移除失敗"]
        });
      }
      await fetchFavoriteList();
    }
  });
};

onMounted(async () => {
  await fetchFavoriteList();
  await fetchFollowers();
});
</script>

<template>
  <div class="popup-wrap is-active">
    <div class="popup-center">
      <div class="popup-main">
        <button class="popup-close js-close" @click="modalStore.closeModal()" />
        <div class="popup-form2">
          <div class="give-search input-style">
            <div class="input">
              <input
                type="search"
                id="userName2"
                v-model="searchText"
                maxlength="10"
                v-max-length="'niceName'"
                placeholder="請輸入暱稱"
              />
            </div>
            <button
              class="btn-base btn-base-sm btn-list js-search2"
              @click="onSearch"
            >
              <span>搜尋</span><b></b>
            </button>
          </div>

          <div class="give-overflow">
            <!-- 常用名單 -->
            <div class="give-group">
              <div class="give-title">常用名單</div>
              <div class="give-content">
                <div
                  v-if="filteredFavoriteList.length > 0"
                  class="give-namelist list-1"
                >
                  <ul>
                    <li
                      v-for="(item, index) in filteredFavoriteList"
                      :key="index"
                    >
                      <img :src="getImageUrl(`user-img.png`)" alt="" />
                      <h2>{{ item.playerName }}</h2>
                      <h3>VIP{{ item.vipLevel }}</h3>
                      <figure>
                        <button
                          class="btn-del js-del"
                          @click="onDelete(item)"
                        ></button>
                      </figure>
                    </li>
                  </ul>
                </div>
                <div v-else class="null-tips">
                  <template v-if="searchText"> 查無符合的暱稱 </template>
                  <template v-else> 尚無常用名單 </template>
                </div>
              </div>
            </div>
            <!-- 關注名單 -->
            <div v-if="followerList.length > 0" class="give-group">
              <div class="give-title">關注名單</div>
              <div class="give-content">
                <div class="give-namelist list-2">
                  <ul>
                    <li v-for="(item, index) in followerList" :key="index">
                      <img :src="getImageUrl(`user-img.png`)" alt="" />
                      <h2>{{ item.name }}</h2>
                      <h3>VIP{{ item.vip }}</h3>
                      <figure></figure>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="popup-bg"><b></b></div>
    </div>
    <div class="popup-mask" data-close="false"></div>
    <button
      class="popup-close for-mobile js-close"
      @click="modalStore.closeModal()"
    />
  </div>
</template>

<style scoped>
/* 如有額外樣式請自行補上 */
</style>
