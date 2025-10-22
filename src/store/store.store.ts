import { LimitedProductsModel } from "@/models/store.model";

export const useLimitedStore = defineStore("LimitedProducts", () => {
  const DiscountedProducts = ref<LimitedProductsModel[]>([]); // 初始值為空陣列

  //選擇的限時商品
  const selectedLimitedProduct = ref<LimitedProductsModel | null>(null);

  return {
    DiscountedProducts,
    selectedLimitedProduct
  };
});

export const usePaymentStore = defineStore("Payment", () => {
  interface PaymentMethod {
    id: string; // 付款方式的唯一識別碼
    name: string; // 顯示名稱
    reward: number; // 回饋金額
    image?: string[]; // 可選的圖片陣列，代表付款方式的圖示
  }
  // 定義付款方式
  const paymentMethods = ref<PaymentMethod[]>([
    { id: "payType1", name: "WebATM網路轉賬", reward: 12345678 },
    { id: "payType2", name: "手機/市話/ADSL電信代收", reward: 16888 },
    {
      id: "payType3",
      name: "信用卡",
      reward: 9999,
      image: ["pay-card1.svg", "pay-card2.svg", "pay-card3.svg"]
    },
    {
      id: "payType4",
      name: "其他支付",
      reward: 123144999,
      image: [
        "pay-card4.svg",
        "pay-card5.svg",
        "pay-card6.svg",
        "pay-card7.svg"
      ]
    }
  ]);

  interface PaymentChannel {
    id: string; // 通道的唯一識別碼
    image: string; // 通道對應的圖檔
    relatedPayType: string[]; // 對應的付款方式 id 陣列
  }
  // 定義支付方式列表（銀行圖片）
  const paymentChannels = ref<PaymentChannel[]>([
    {
      id: "payChannel1",
      image: "channels-card.svg",
      relatedPayType: ["payType1", "payType3", "payType4"]
    },
    {
      id: "payChannel2",
      image: "channels-linepay.svg",
      relatedPayType: ["payType4"]
    },
    {
      id: "payChannel3",
      image: "channels-gash.svg",
      relatedPayType: ["payType2", "payType4"]
    },
    {
      id: "payChannel4",
      image: "channels-mycard.svg",
      relatedPayType: ["payType2", "payType4"]
    },
    {
      id: "payChannel5",
      image: "channels-aftee.svg",
      relatedPayType: ["payType3", "payType4"]
    }
  ]);
  // 提交付款資訊的方法
  interface PayingData {
    methodId?: string; // 使用者選擇的付款方式 ID
    methodName?: string; // 使用者選擇的付款通道 ID
    reward?: number; // 使用者選擇的付款方式回饋金額
    channelImage?: string; // 使用者選擇的付款通道圖片

    // 可自行擴充更多欄位...
  }
  const payingData = reactive<PayingData>({});

  return {
    paymentMethods,
    paymentChannels,
    payingData
  };
});
