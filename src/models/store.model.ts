export interface ProductModel {
  shopID: number;
  itemID: number;
  itemName: string;
  remark: string;
  price: number;
}

export interface LimitedProductsModel {
  itemID: number;
  itemName: string;
  remark: string;
  price: number;
  image: string;
  endTime: string;
  startTime: string;
  enable: boolean;
  disableReason: string;
  nextTime: string; // 下一次的時間
}

export interface StorePaymentModel {
  name: string; // 顯示名稱
  bonus: number; // 額外贈送的遊戲幣
  cardTypes: number[]; // 信用卡支援卡別（如有）
  virtualCurrencyTypes: number[]; // 虛擬幣支援類型（如有）
  type: "creditCard" | "virtualCurrency" | "unknown"; // 類型分類
  bonusGameCoin: number; // 贈送的遊戲幣
}

export interface StoreBuyModel {
  itemID: number; // 商品 ID
  virtualCurrency: number; // 付款方式
  email?: string; // 需要發票時的 email
  paymentName: string; // 支付方式
}
