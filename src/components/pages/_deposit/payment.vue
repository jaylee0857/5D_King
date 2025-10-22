<script setup lang="ts">
import { ref, computed } from "vue";
import { getImageUrl } from "@/utils/getImageUrl";
import { useDialogStore } from "@/store/dialog.store";
import { getStorePaymentList } from "@/apis/store.api";
import { StorePaymentModel } from "@/models/store.model";
import { StorePaymentAdapterService } from "@/adapters/store.adapter";
import { thousandSeparator } from "@/utils/ThousandSeparator";
import { generateRandomId } from "@/utils/stringHandle";

const NEED_CHANNEL_PAYMENTS = ["virtualCurrency"];

const dialogStore = useDialogStore();

const randomId = generateRandomId("payment", 8); // 產生隨機 ID，長度為 8 位數

const paymentList = ref<StorePaymentModel[]>([]); // ✅ 型別改為 StorePaymentResponse

// 付款方式選擇Index
const selectedPaymentIndex = ref<number>(0); // 預設選第一個（index: 0）
// 付款方式
const selectedPayment = computed(
  () => paymentList.value[selectedPaymentIndex.value]
);

const completedPayment = defineModel<{
  payment: StorePaymentModel;
  channel: number;
}>({
  default: {
    payment: {},
    channel: -1
  }
});

// 支付方式選擇Index
const selectedChannelIndex = ref<number>(0); // 預設選第一個（index: 0）
// 支付方式
const selectedChannel = computed(() => {
  let channel = -1;
  switch (selectedPayment.value?.type) {
    case "virtualCurrency":
      channel =
        selectedPayment.value.virtualCurrencyTypes[selectedChannelIndex.value];
      break;
    case "creditCard":
      channel = selectedPayment.value.cardTypes[selectedChannelIndex.value];
      break;
  }
  return channel;
});

const fetchPaymentList = async () => {
  const res = await getStorePaymentList();
  if (res.errorCode === 0) {
    paymentList.value = StorePaymentAdapterService.adaptMany(res.data);
  } else {
    dialogStore.show({
      title: "錯誤",
      message: [res.errorMessage || "取得付款方式失敗"]
    });
  }
  console.log(paymentList.value);
};

const init = () => {
  fetchPaymentList();
};

init();

// 付款方式更新同步到 completedPayment
watch(selectedPayment, () => {
  console.log("selectedPayment.value", selectedPayment.value);
  completedPayment.value.payment = selectedPayment.value;
});

// 支付方式更新同步到 completedPayment
watch(selectedChannel, () => {
  completedPayment.value.channel = selectedChannel.value;
});
</script>

<template>
  <div class="deposit-choose-list">
    <h2 class="deposit-title">選擇付款方式</h2>
    <div class="deposit-pay-list">
      <ul>
        <li v-for="(item, index) in paymentList" :key="index">
          <input
            type="radio"
            name="payGroup1"
            :id="'payType' + (index + 1) + randomId"
            :value="index"
            v-model="selectedPaymentIndex"
          />

          <label :for="'payType' + (index + 1) + randomId">
            <template
              v-if="!item.cardTypes.length && !item.virtualCurrencyTypes.length"
            >
              {{ item.name }}
            </template>

            <template v-else>
              <figure>
                <!-- 信用卡 -->
                {{ item.name }}
                <img
                  v-for="imgID in item.cardTypes || []"
                  :key="`credit-${imgID}`"
                  :src="getImageUrl(`credit-card${imgID}.svg`)"
                  :alt="item.name"
                />

                <!-- 第三方支付 -->
                <img
                  v-for="imgID in item.virtualCurrencyTypes || []"
                  :key="`virtual-${imgID}`"
                  :src="getImageUrl(`virtual-currency${imgID}.svg`)"
                  :alt="item.name"
                />
              </figure>
            </template>
          </label>

          <p>
            <span>獲</span>
            <img src="@/assets/image/coins.png" alt="金幣" />
            <span class="formatNum">{{
              thousandSeparator(item.bonusGameCoin)
            }}</span>
          </p>
        </li>
      </ul>
    </div>

    <template v-if="NEED_CHANNEL_PAYMENTS.includes(selectedPayment?.type)">
      <h2 class="deposit-title">選擇支付方式</h2>
      <div class="deposit-pay-channels">
        <ul v-if="selectedPayment">
          <!-- 信用卡群組 -->
          <template v-if="selectedPayment.cardTypes?.length">
            <li
              v-for="imgID in selectedPayment.cardTypes"
              :key="'credit-' + imgID"
            >
              <input
                type="radio"
                name="payGroup2"
                :id="`payCard${imgID}-${randomId}`"
                :value="imgID"
                v-model="selectedChannelIndex"
              />
              <label :for="`payCard${imgID}-${randomId}`">
                <img :src="getImageUrl(`credit-card${imgID}.svg`)" />
              </label>
            </li>
          </template>

          <!-- 第三方支付群組 -->
          <template v-if="selectedPayment.virtualCurrencyTypes?.length">
            <li
              v-for="imgID in selectedPayment.virtualCurrencyTypes"
              :key="'virtual-' + imgID"
            >
              <input
                type="radio"
                name="payGroup2"
                :id="`payVirtual${imgID}`"
                :value="imgID"
                v-model="selectedChannel"
              />
              <label :for="`payVirtual${imgID}`">
                <img :src="getImageUrl(`virtual-currency${imgID}.svg`)" />
              </label>
            </li>
          </template>
        </ul>
      </div>
    </template>
  </div>
</template>
