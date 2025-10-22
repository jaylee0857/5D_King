<script setup lang="ts">
import { useModalStore } from "@/store/modal.store";
import { formatThousandSeparator } from "@/utils/formatThousandSeparator";
import { getImageUrl } from "@/utils/getImageUrl";
import { sendGift } from "@/apis/transaction.api";
import { updateFavoritePlayer } from "@/apis/user.api";
import { useDialogStore } from "@/store/dialog.store";
import { useEventBusStore } from "@/store/eventBus.store";

const eventBus = useEventBusStore();
const modalStore = useModalStore();
const dialogStore = useDialogStore();
// 接收 modalStore 中傳入的資料（例如：playerName、amount）
const { playerName, amount } = modalStore.modalData || {
  playerName: "",
  amount: 0
};

// 點擊送出
const onConfirm = async () => {
  console.log("[modalData]", modalStore.modalData);
  const res = await sendGift({
    receiverUID: modalStore.modalData.playerUID,
    gameCoin: modalStore.modalData.amount,
    content: ""
  });
  if (res.errorCode === 0) {
    // ✅ 成功：顯示成功 dialog
    dialogStore.show({
      title: "提示",
      message: ["贈禮成功"]
    });
    eventBus.trigger("clear-give");
  } else {
    // ❌ 失敗：顯示錯誤 dialog
    dialogStore.show({
      title: "錯誤",
      message: [res.errorMessage || "發送失敗"]
    });
  }
  if (modalStore.modalData.isAddToFavorite) {
    await updateFavoritePlayer({
      targetID: modalStore.modalData.playerID,
      status: true
    });
  }
  await modalStore.modalData.fetchGiftQuota?.();
  await modalStore.modalData.fetchFavoriteList();
  modalStore.closeModal();
};
</script>

<template>
  <div class="popup-wrap is-active">
    <div class="popup-center">
      <div class="popup-main">
        <!-- 關閉按鈕 -->
        <button class="popup-close js-close" @click="modalStore.closeModal()" />
        <div class="popup-oveflow">
          <div class="give-confirm">
            <figure>
              <img :src="getImageUrl('user-img.png')" />
              <figcaption>{{ playerName }}</figcaption>
            </figure>
            <hgroup>
              <h2>贈禮金額</h2>
              <p>
                <strong>{{ formatThousandSeparator(amount) }}</strong>
              </p>
            </hgroup>
          </div>
          <div class="popup-btns">
            <button
              class="btn-base btn-blue-lg full js-confirm"
              @click="onConfirm"
            >
              <span>送出</span><b></b>
            </button>
          </div>
        </div>
        <div class="popup-bg"><b></b></div>
      </div>
    </div>
    <div class="popup-mask" data-close="false"></div>
    <button
      class="popup-close for-mobile js-close"
      @click="modalStore.closeModal()"
    />
  </div>
</template>

<style scoped lang="scss">
/* 你可以補上 give-confirm 相關樣式 */
</style>
