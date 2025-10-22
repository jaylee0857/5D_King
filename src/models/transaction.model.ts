// ✅ 商城紀錄的前端資料模型
export interface StoreRecordModel {
  transactionID: string; // 紀錄 ID
  type: string; // 商品名稱
  gameCoin: number; // 花費金額
  dateTime: string; // 購買時間（格式如 2025-03-27T10:16:31+08:00）
}

// ✅ 禮物紀錄的前端資料模型
export interface GiftRecordModel {
  transactionID: number; // 交易編號
  type: string; // 類型（例如：贈禮）
  otherSideID: number; // 對方會員 ID
  otherSideName: string; // 對方暱稱（可能為空）
  dateTime: string; // 時間字串（ISO 格式）
}

export interface GiftDetailModel {
  dateTime: string;
  fee: number;
  gameCoin: number;
  otherSideID: number;
  otherSideName: string;
  transactionID: number;
  type: string;
}
// 📌 GiftQuotaModel：前端顯示用的資料結構
export interface GiftQuotaModel {
  dailyLimit: number; // 每日可送上限
  sentToday: number; // 今日已送
  playerSendSafeGameCoin: number; // 可安全送出
  frozen: number; // 凍結金幣
  reserved: number; // 保留金幣
  remainingGiftAmount: number;
}
// 📌 FreezeCoinModel：前端顯示用資料結構
export interface FreezeCoinModel {
  freezeCoin: number; // 凍結金幣
  expireAt: string; // 到期時間（顯示格式：前端可自行轉換）
}
