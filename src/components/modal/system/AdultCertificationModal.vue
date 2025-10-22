<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useModalStore } from "@/store/modal.store";
import { getImageUrl } from "@/utils/getImageUrl";

// 勾選 checkbox 狀態
const isNotipsChecked = ref(true);

// 取得 modal 管理 store
const modalStore = useModalStore();

// 使用者點擊「已滿 18 歲」
const confirmAge = () => {
  // 若有勾選「不再提示」則記錄 localStorage
  if (isNotipsChecked.value) {
    localStorage.setItem("noAgePopup", "true");
  }

  // 關閉 modal
  modalStore.closeModal();
};

const cancelAge = () => {
  window.location.href = "https://www.google.com"; // 轉址到 Google
};

// 若 localStorage 內已經紀錄「不再提示」就不顯示彈窗
onMounted(() => {
  if (localStorage.getItem("noAgePopup") === "true") {
    modalStore.closeModal(); // 自動關閉
  }
});
</script>

<template>
  <div id="yearPop" class="popup-wrap is-active">
    <div class="popup-center">
      <div class="popup-main">
        <div class="popup-card">
          <img :src="getImageUrl('r18.png')" class="r18" alt="r18" />
          <div class="popup-textBox">
            <p>提醒：本網站服務於遊戲軟體分級為限制級</p>
            <p>使用本服務前請確認您已滿18歲</p>
          </div>

          <div class="popup-btns">
            <button class="popup-btn popup-btn-red" @click.prevent="cancelAge">
              未滿18歲
            </button>

            <button class="popup-btn popup-btn-green" @click="confirmAge">
              已滿18歲
            </button>
          </div>

          <div class="popup-tips">
            <input type="checkbox" id="notips" v-model="isNotipsChecked" />
            <label for="notips">不再提示</label>
          </div>
        </div>
      </div>

      <!-- <div class="popup-bg"><b></b></div> -->
    </div>
  </div>
</template>
