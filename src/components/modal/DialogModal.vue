<script setup lang="ts">
import { useDialogStore } from "@/store/dialog.store";
import { storeToRefs } from "pinia";

const dialogStore = useDialogStore();
const {
  isVisible,
  title,
  message,
  confirmText,
  link,
  btnAction,
  cancelText,
  cancelAction
} = storeToRefs(dialogStore);

const close = dialogStore.closeDialog;

// 點擊按鈕的行為處理
const onConfirm = async () => {
  if (btnAction.value) {
    await Promise.resolve(btnAction.value()); // 支援同步與非同步
  }
  close();
};

const onCancel = async () => {
  if (cancelAction.value) {
    await Promise.resolve(cancelAction.value()); // 支援 async
  }
  close(); // 關閉 dialog
};
</script>

<template>
  <Teleport to="body">
    <div v-if="isVisible" class="dialog-container popup-wrap is-active">
      <div class="popup-center">
        <div class="popup-main">
          <!-- 上方關閉按鈕 -->
          <button class="popup-close js-close" @click="close"></button>

          <div class="popup-oveflow">
            <div class="popup-head">
              <h2>{{ title }}</h2>
            </div>
            <div class="popup-content">
              <div class="popup-text">
                <!-- ✅ 支援多行 HTML 訊息 -->
                <p
                  v-for="(line, index) in message"
                  :key="index"
                  v-html="line"
                ></p>
              </div>
            </div>

            <!-- ✅ 根據有無 confirmText 顯示按鈕 -->
            <div class="popup-btns" v-if="confirmText || cancelText">
              <button
                v-if="cancelText"
                class="btn-base btn-brown-lg"
                @click="onCancel"
              >
                <span>{{ cancelText }}</span
                ><b></b>
              </button>
              <!-- 若是 link 則使用 <a>，否則是 <button> -->
              <a
                v-if="link"
                :href="link"
                class="btn-base btn-blue-lg full"
                target="_blank"
              >
                <span>{{ confirmText }}</span
                ><b></b>
              </a>

              <button
                v-else
                class="btn-base btn-blue-lg full"
                @click="onConfirm"
              >
                <span>{{ confirmText }}</span
                ><b></b>
              </button>
            </div>
          </div>
        </div>

        <div class="popup-bg"><b></b></div>
      </div>

      <div class="popup-mask" @click="close"></div>
      <button class="popup-close for-mobile js-close" @click="close"></button>
    </div>
  </Teleport>
</template>
