<script setup lang="ts">
import { ref } from "vue";
import { useModalStore } from "@/store/modal.store";
import { useUserStore } from "@/store/user.store";
import { validateFieldAndNotice } from "@/utils/validateField";
import { useDialogStore } from "@/store/dialog.store";

const modalStore = useModalStore(); // 取得 modal store 實例
const userStore = useUserStore();
const dialogStore = useDialogStore();

// 暱稱輸入欄位綁定
const nickname = ref("");

// 點擊確定時觸發
const onSubmit = async () => {
  const isValid = validateFieldAndNotice("nickname", nickname.value);

  if (!isValid) return;
  const success = await userStore.updatePlayerNameAction({
    playerName: nickname.value
  });
  if (success) {
    dialogStore.show({
      title: "提示",
      message: ["名稱更新成功"]
    });
    modalStore.closeModal(); // 關閉彈窗
  }
};
</script>

<template>
  <div class="popup-wrap is-active">
    <div class="popup-center">
      <div class="popup-main">
        <!-- 桌機關閉按鈕 -->
        <button
          class="popup-close js-close"
          @click="modalStore.closeModal()"
        ></button>
        <div class="popup-oveflow">
          <div class="popup-head">
            <h2>變更暱稱</h2>
          </div>
          <div class="popup-content">
            <div class="popup-form">
              <p class="text-left">
                ※提醒：暱稱不可與他人重複，<b class="red">只能變更一次</b>
              </p>
              <div class="input-style">
                <label for="userName">暱稱</label>
                <div class="input account">
                  <input
                    type="text"
                    id="userName"
                    v-model="nickname"
                    v-max-length="'nickname'"
                    placeholder="1~10個中英數字"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="popup-btns">
            <button
              class="btn-base btn-blue-lg btn-submit full js-name-submit"
              @click="onSubmit"
            >
              <span>確定</span><b></b>
            </button>
          </div>
        </div>
      </div>
      <div class="popup-bg"><b></b></div>
    </div>
    <!-- 手機版關閉按鈕 -->
    <div class="popup-mask" data-close="false"></div>
    <button
      class="popup-close for-mobile js-close"
      @click="modalStore.closeModal()"
    ></button>
  </div>
</template>
