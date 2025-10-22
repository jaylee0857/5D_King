export interface ProductsResponse {
  shopID: number;
  itemID: number;
  itemName: string;
  remark: string;
  price: number;
}

export interface DiscountedProductsResponse {
  itemID: number;
  itemName: string;
  remark: string;
  price: number;
  image: string;
  startTime: string;
  endTime: string;
  enable: boolean;
  nextTime?: string; // 下一次的時間
  disableReason?: number; // 商品無法購買的原因
}

// ✅ 購買商品請求格式
export interface StorePurchaseRequest {
  itemID: number; // 商品 ID（必填）
  returnURL: string; // 回傳網址（必填）
  virtualCurrency: number; // 付款方式（必填）
  email?: string; // 發票寄送 Email（可選）
}

// ✅ 購買商品回應格式
export interface StorePurchaseResponse {
  transactionID: string;
  shopID: number;
  itemID: number;
  price: number;
  currency: string;
  validateURL: string;
  at: string; // 購買時間（ISO 時間格式）
}
export interface StorePaymentResponse {
  name: string; // 顯示名稱（例：信用卡、第三方支付）
  bonusGameCoin: number; // 贈送的遊戲幣（目前都為 0）
  creditCard: number[] | null; // 若為信用卡，顯示支援的卡別
  virtualCurrency: number[] | null; // 若為虛擬貨幣，顯示支援的支付方式
}
