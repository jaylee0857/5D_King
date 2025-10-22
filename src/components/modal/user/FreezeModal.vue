<script setup lang="ts">
import { useModalStore } from "@/store/modal.store";
import { thousandSeparator } from "@/utils/ThousandSeparator";
import { formatDate } from "@/utils/date";

// 📌 引入必要模組
import { getFreezeCoinList } from "@/apis/transaction.api"; // 封裝好的 API 方法
import { FreezeCoinAdapterService } from "@/adapters/transaction.adapter"; // 資料轉換器
import { FreezeCoinModel } from "@/models/transaction.model"; // 前端顯示資料格式

const modalStore = useModalStore();

const freezeCoinList = ref<FreezeCoinModel[]>([]); // 儲存轉換後的凍結金幣資料陣列

// 📌 發送 API 請求取得凍結金幣列表
const fetchFreezeCoins = async () => {
  const response = await getFreezeCoinList(); // 呼叫後端 API
  console.log(response, "response"); // ✅ 可選：除錯用
  if (response.errorCode === 0) {
    console.log(response.data, "response.data"); // ✅ 可選：除錯用
    freezeCoinList.value = FreezeCoinAdapterService.adaptMany(response.data); // ✅ 使用轉換器
  }
};

// 📌 元件掛載完成後自動載入資料
onMounted(() => {
  fetchFreezeCoins();
});
</script>

<template>
  <div class="popup-wrap is-active">
    <div class="popup-center">
      <div class="popup-main">
        <button class="popup-close js-close" @click="modalStore.closeModal()" />
        <div class="popup-oveflow">
          <div class="freeze-wrap">
            <div class="freeze-list">
              <ul>
                <li>
                  <div class="f-1">凍結時間</div>
                  <div class="f-a text-right">
                    <div class="amount">凍結金額</div>
                  </div>
                </li>

                <li v-for="(item, index) in freezeCoinList" :key="index">
                  <div class="f-1">
                    {{ formatDate(item.expireAt, "yyyy/MM/dd HH:mm") }}
                  </div>
                  <div class="f-a text-right">
                    <div class="amount">
                      <strong
                        ><span class="formatNum">{{
                          thousandSeparator(item.freezeCoin)
                        }}</span></strong
                      >
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div class="popup-bg"><b></b></div>
    </div>
    <div class="popup-mask"></div>
    <button
      class="popup-close for-mobile js-close"
      @click="modalStore.closeModal()"
    />
  </div>
</template>

<style scoped>
.popup-main {
  min-height: unset;
}
</style>
