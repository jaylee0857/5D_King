<script setup lang="ts">
// 📌 [1] 頁面元件 (Pages)
import ContainerTitle from "@/components/common/ContainerTitle.vue";
import DepositNav from "@/components/pages/_deposit/DepositNav.vue"; // 導覽列元件
import storage from "store2";
import LimitedTimeProducts from "@/components/pages/_deposit/limitedTimeProducts.vue";
import Payment from "@/components/pages/_deposit/payment.vue";
import { getImageUrl } from "@/utils/getImageUrl";
import { thousandSeparator } from "@/utils/ThousandSeparator";
//pinia
import { storeToRefs } from "pinia";
import { useLimitedStore } from "@/store/store.store";
//套件
import Swiper from "swiper";
import { Navigation } from "swiper/modules";
//API
import { getProduct, getDiscountedProducts } from "@/apis/store.api";
//轉換器
import {
  storeProductAdapter,
  storeDiscountedProductsAdapter
} from "@/adapters/store.adapter";
//模型
import {
  ProductModel,
  LimitedProductsModel,
  StorePaymentModel
} from "@/models/store.model";
import { useModalStore } from "@/store/modal.store"; // 🧠 Modal 管理 Store
import { useStoreWorkflow } from "@/composables/useStoreWorkflow";

const storeWorkflow = useStoreWorkflow();
const modalStore = useModalStore();

//限時商品
const discountedProductsStore = useLimitedStore();
const { DiscountedProducts, selectedLimitedProduct } = storeToRefs(
  discountedProductsStore
);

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

///限時商品API
const fetchDiscountedProducts = async () => {
  const token = storage.session.get("token");
  if (!token) return; // 沒有 token 就不處理
  const res = await getDiscountedProducts();
  DiscountedProducts.value = storeDiscountedProductsAdapter.adaptMany(res.data);
};

const selectDiscountedProducts = (product: LimitedProductsModel) => {
  if (product) {
    selectedLimitedProduct.value = product;
    console.log("被選中得限量商品", selectedLimitedProduct.value);
  }
};

// 常駐商品數據
const ProductList = ref<ProductModel[]>([]); // 初始值為空陣列
const chooseProduct = ref<ProductModel>({
  shopID: 0, // 預設店鋪 ID
  itemID: 0, // 預設商品 ID
  itemName: "", // 預設名稱
  remark: "", // 預設備註
  price: 0 // 預設價格
});

const selectedProduct = (product: ProductModel) => {
  chooseProduct.value = product;
};

const fetchProduct = async () => {
  const res = await getProduct();
  ProductList.value = storeProductAdapter.adaptMany(res.data);
  chooseProduct.value = ProductList.value[0];
  console.log("  ProductList.value", ProductList.value);
};

//限時商品結帳彈窗
const openPaymentWindow = () => {
  modalStore.openModal(
    "store/PaymentWindowModal",
    selectedLimitedProduct.value
  );
};

// //填寫信箱彈窗
// const openMailWindow = () => {
//   console.log(selectedProduct);
//   modalStore.openModal("system/MailWindowModal", {
//     ...selectedPayment.value,
//     ...chooseProduct.value,
//     selectedChannel: selectedChannel.value,
//     returnURL: window.location.href,
//     virtualCurrency: 1,
//     email: "test@example.com" // 可選
//   });
// };

const onSubmitToPay = () => {
  // 目前支付流程API格式只有MYCARD，其他串法不確定，先以SWITCH區分並分開操作
  console.log("選擇的支付方式與通道", selectPaymentAndChannel.value);
  storeWorkflow.onBuyProductProcess({
    itemID: chooseProduct.value.itemID,
    virtualCurrency: selectPaymentAndChannel.value.channel,
    paymentName: selectPaymentAndChannel.value.payment.name
  });
};

//swiper
const swiperInstance = ref<Swiper | null>(null);
//限時商品上一頁
const goPrev = () => {
  swiperInstance.value?.slidePrev();
};

//限時商品下一頁
const goNext = () => {
  swiperInstance.value?.slideNext();
};

const init = () => {
  fetchProduct();
  fetchDiscountedProducts();
};

init();
onMounted(() => {
  swiperInstance.value = new Swiper(".slider-main", {
    modules: [Navigation], // 啟用 Swiper 的 Navigation 模組（如果想手動控制，也可以去掉）
    slidesPerView: "auto", // 自適應顯示
    spaceBetween: 8 // 卡片間距
  });
});
</script>

<template>
  <div class="container-content">
    <ContainerTitle
      imgDesktop="title-deposit.png"
      imgMobile="title-deposit-m.png"
    />
    <DepositNav />
    <div class="container-frame frame-style dark-style padding-x-0">
      <div class="deposit-wrap" v-if="DiscountedProducts.length > 0">
        <!-- 限時產品 -->
        <div class="deposit-slider">
          <div class="slider-main swiper">
            <div class="swiper-wrapper">
              <LimitedTimeProducts
                v-for="products in DiscountedProducts"
                :key="products.itemID"
                :imgSrc="products.image"
                :itemName="products.itemName"
                :price="products.price"
                :remark="products.remark"
                :effectiveTime="products.endTime"
                :disable-reason="products.disableReason"
                class="swiper-slide"
                @click="
                  () => {
                    selectDiscountedProducts(products); // 調用選擇商品的函式
                    openPaymentWindow(); // 調用打開付款視窗的函式
                  }
                "
              />
            </div>
          </div>
          <div class="swiper-button-prev btn-prev" @click="goPrev"></div>
          <div class="swiper-button-next btn-next" @click="goNext"></div>
        </div>
      </div>
      <!-- 長駐產品 -->
      <div class="deposit-form">
        <div class="hr-solid"></div>
        <div class="deposit-flex">
          <div class="deposit-points-list">
            <div
              v-for="point in ProductList"
              :key="`${point.itemID}`"
              class="deposit-points-item"
              @click="() => selectedProduct(point)"
            >
              <input
                type="radio"
                name="radioGroup"
                :id="`${point.itemID}`"
                :value="point.itemID"
                v-model="chooseProduct.itemID"
              />
              <label :for="`${point.itemID}`">
                <div class="flex">
                  <div class="points">
                    <img :src="getImageUrl('coins.png')" alt="Coins" />
                    <hgroup>
                      <h2 style="margin-bottom: 0">
                        <span class="formatNum">{{ point.itemName }}</span>
                      </h2>
                      <p v-if="point.price">
                        加贈
                        <span class="formatNum">{{
                          thousandSeparator(point.price)
                        }}</span>
                      </p>
                    </hgroup>
                  </div>
                  <div class="price">
                    <div class="btn-base btn-base-xs">
                      <span
                        >NT.
                        <i class="formatNum">{{
                          thousandSeparator(point.price)
                        }}</i></span
                      >
                      <b></b>
                    </div>
                  </div>
                </div>
              </label>
            </div>
          </div>
          <!-- 選擇結帳 -->
          <Payment key="deposit" v-model="selectPaymentAndChannel" />
        </div>
        <!-- 付款 -->
      </div>
      <div class="hr-solid rwd-hide"></div>
      <div class="deposit-bottom">
        <h2 class="deposit-title">確認購買項目</h2>
        <div class="deposit-confirm rwd-style">
          <ul>
            <li>
              <img :src="getImageUrl('coins.png')" />
              <strong
                ><b class="formatNum">{{ chooseProduct.itemName }}</b></strong
              >
            </li>
            <li>
              <span>付款金額</span>
              <strong
                >NT$
                <b class="formatNum">{{
                  thousandSeparator(
                    chooseProduct.price +
                      selectPaymentAndChannel.payment.bonusGameCoin
                  )
                }}</b></strong
              >
            </li>
          </ul>
          <button class="btn-pay" @click="onSubmitToPay">
            <span>前往付款</span><b></b>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss"></style>
