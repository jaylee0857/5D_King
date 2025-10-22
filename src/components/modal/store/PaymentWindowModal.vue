<script setup lang="ts">
import { StorePaymentModel } from "@/models/store.model";
import { getImageUrl } from "@/utils/getImageUrl";
import Payment from "@/components/pages/_deposit/payment.vue";
import { useLimitedStore } from "@/store/store.store";
import { storeToRefs } from "pinia";
import { useModalStore } from "@/store/modal.store"; // 🧠 Modal 管理 Store
import { useCountdownTimer } from "@/composables/useCountdownTimer";
import { useStoreWorkflow } from "@/composables/useStoreWorkflow";
import { thousandSeparator } from "@/utils/ThousandSeparator";

const modalStore = useModalStore();
const store = useLimitedStore();
const storeWorkflow = useStoreWorkflow();
const { selectedLimitedProduct } = storeToRefs(store);

// 支付方式與相關通道
const selectPaymentAndChannel = ref<{
  payment: StorePaymentModel;
  channel: number;
}>({
  payment: {
    name: "",
    bonus: -1,
    cardTypes: [],
    virtualCurrencyTypes: [],
    type: "unknown",
    bonusGameCoin: 0
  },
  channel: -1
});

// const openMailWindow = () => {
//   console.log(selectedLimitedProduct);
//   modalStore.openModal("system/MailWindowModal", modalStore.modalData);
// };

const onSubmitToPay = () => {
  // 目前支付流程API格式只有MYCARD，其他串法不確定，先以SWITCH區分並分開操作
  storeWorkflow.onBuyProductProcess({
    itemID: selectedLimitedProduct.value.itemID,
    virtualCurrency: selectPaymentAndChannel.value.channel,
    paymentName: selectPaymentAndChannel.value.payment.name
  });
};

// 取出 selectedLimitedProduct.effectiveTime，並包成 computed ref
const effectiveTime = computed(() => selectedLimitedProduct.value.endTime);

// 傳入 countdown composable
const { countdownText } = useCountdownTimer(effectiveTime);
</script>

<template>
  <div id="depositPop" class="popup-wrap is-active">
    <div class="popup-center">
      <div class="popup-main">
        <button
          class="popup-close js-close"
          @click="modalStore.closeModal()"
        ></button>
        <div class="gift-info-wrap">
          <div class="gift-info-content">
            <div class="gift-label" v-if="selectedLimitedProduct.remark">
              <span
                ><strong>{{ selectedLimitedProduct.remark }}</strong
                >加碼</span
              >
            </div>
            <figure class="gift-img">
              <img :src="selectedLimitedProduct.image" />
            </figure>
            <div class="gift-hr"></div>
            <hgroup class="gift-content">
              <time datetime="" class="gift-time">{{ countdownText }}</time>
              <p>內容：</p>
              <p>
                <img :src="getImageUrl('coins.png')" />
                <span class="formatNum">{{
                  thousandSeparator(selectedLimitedProduct.price)
                }}</span>
              </p>
            </hgroup>
          </div>
          <b></b>
        </div>
        <div class="hr-solid"></div>

        <Payment key="modal" v-model="selectPaymentAndChannel" />
        <div class="deposit-bottom">
          <h2 class="deposit-title">確認購買項目</h2>
          <div class="deposit-confirm rwd-style">
            <ul>
              <li>
                <span>完成付款後獲得</span>
                <img :src="getImageUrl('coins.png')" />
                <strong
                  ><b class="formatNum">{{
                    thousandSeparator(
                      selectedLimitedProduct.price +
                        selectPaymentAndChannel.payment.bonusGameCoin
                    )
                  }}</b></strong
                >
              </li>
              <li>
                <span>付款金額</span>
                <strong
                  >NT$
                  <b class="formatNum">{{
                    thousandSeparator(selectedLimitedProduct.price)
                  }}</b></strong
                >
              </li>
            </ul>
          </div>
        </div>
        <div class="popup-btns">
          <button class="btn-pay js-mail" @click="onSubmitToPay">
            <span>前往付款</span><b></b>
          </button>
        </div>
      </div>
      <div class="popup-bg"><b></b></div>
    </div>
    <div class="popup-mask" data-close="false"></div>
  </div>
</template>
