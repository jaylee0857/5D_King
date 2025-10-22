<script setup lang="ts">
import { useModalStore } from "@/store/modal.store";
import { formatThousandSeparator } from "@/utils/formatThousandSeparator";
const modalStore = useModalStore();
const giftQuota = modalStore.modalData;

// 點擊「明細」按鈕時開啟 FreezeModal
const openFreezeModal = () => {
  modalStore.openModal("user/FreezeModal");
};

// 關閉 Modal
</script>

<template>
  <div class="popup-wrap is-active">
    <div class="popup-center">
      <div class="popup-main">
        <button class="popup-close js-close" @click="modalStore.closeModal()" />
        <div class="popup-oveflow">
          <div class="quota-wrap">
            <div class="quota-list">
              <ul>
                <li>
                  <div class="f-1">今日可贈禮額度</div>
                  <div class="f-a">
                    {{ formatThousandSeparator(giftQuota.sentToday) }}/{{
                      formatThousandSeparator(giftQuota.dailyLimit)
                    }}
                  </div>
                </li>
                <li>
                  <div>
                    ※ 每日贈禮上限依照
                    <router-link to="/_tutorial/vip">VIP權利</router-link>
                    不同而異
                  </div>
                </li>
                <li class="flex">
                  <div class="f-a">凍結金額</div>
                  <div class="f-1 text-right">
                    <strong>{{
                      formatThousandSeparator(giftQuota.frozen)
                    }}</strong>
                  </div>
                  <div class="f-a">
                    <button
                      class="btn-base btn-base-xs btn-detail js-detail-btn"
                      @click="openFreezeModal"
                    >
                      <span>明細</span><b></b>
                    </button>
                  </div>
                </li>
                <li>
                  <div class="f-1">
                    <p>
                      ※ 儲值獲得的金幣將凍結 7
                      日，凍結期間可進行遊戲，不可進行贈禮。
                    </p>
                    <p>※ 金幣餘額需保留 30,000 金幣。</p>
                  </div>
                </li>
              </ul>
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
/* 可補上額度樣式 */
</style>
