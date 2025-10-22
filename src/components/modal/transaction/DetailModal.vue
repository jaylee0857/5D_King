<script setup lang="ts">
import { useModalStore } from "@/store/modal.store";
import { getGiftDetail } from "@/apis/transaction.api";
import { GiftDetailResponse } from "@/types/transaction.type";
import { GiftDetailAdapterService } from "@/adapters/transaction.adapter";
import { thousandSeparator } from "@/utils/ThousandSeparator";
const modalStore = useModalStore();
const detail = ref<GiftDetailResponse | null>(null);
// 拿到 modal 傳進來的 id
const id = computed(() => modalStore.modalData);

// 呼叫 API
const fetchDetail = async () => {
  const res = await getGiftDetail({ transactionID: id.value });
  // const res = {
  //   errorCode: 0,
  //   errorMessage: "",
  //   data: {
  //     id: 123456,
  //     fromPlayer: "送禮人A",
  //     toPlayer: "收禮人B",
  //     amount: 5000,
  //     fee: 50,
  //     createdAt: "2025-03-27T14:30:00+08:00"
  //   }
  // };

  if (res.errorCode === 0) {
    detail.value = GiftDetailAdapterService.adapt(res.data);
    console.log("詳情資訊", detail.value);
  }
};

onMounted(() => {
  if (id.value) fetchDetail();
});
</script>

<template>
  <div class="popup-wrap is-active">
    <div class="popup-center">
      <div class="popup-main">
        <button class="popup-close js-close" @click="modalStore.closeModal()" />

        <div class="popup-oveflow">
          <div class="popup-head">
            <h2>交易明細</h2>
          </div>

          <div class="popup-list">
            <ul>
              <li>
                <div>日期</div>
                <div>{{ detail?.dateTime }}</div>
              </li>
              <li>
                <div>序號</div>
                <div>{{ detail?.otherSideID }}</div>
              </li>
              <li>
                <div>類型</div>
                <div>{{ detail?.type }}</div>
              </li>
              <li>
                <div>對象</div>
                <div>{{ detail?.otherSideName }}</div>
              </li>
              <li>
                <div>金幣</div>
                <div>
                  <span class="formatNum">{{
                    thousandSeparator(detail?.gameCoin)
                  }}</span>
                </div>
              </li>
              <li>
                <div>手續費</div>
                <div>
                  <span class="formatNum">{{
                    thousandSeparator(detail?.fee)
                  }}</span>
                </div>
              </li>
            </ul>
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
/* 如有需要可補上樣式 */
</style>
