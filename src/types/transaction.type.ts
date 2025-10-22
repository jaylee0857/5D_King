// 📌 禮物紀錄：單筆資料格式
export interface GiftRecord {
  transactionID: number; // 交易編號
  type: string; // 類型（例如：贈禮）
  otherSideID: number; // 對方會員 ID
  otherSideName: string; // 對方暱稱（可能為空）
  dateTime: string; // 時間字串（ISO 格式）
}
// 📌 取得禮物紀錄的請求參數格式
export interface GetGiftRecordRequest {
  page: number;
  pageLimit: number;
}

// 📌 商城紀錄：單筆資料格式
export interface StoreRecord {
  transactionID: string; // 訂單編號
  type: string; // 購買類型，例如「線上購點」
  gameCoin: number; // 購買的金幣數量
  dateTime: string; // 時間字串（ISO 格式）
}

// 📌 取得商城紀錄的請求參數格式
export interface GetStoreRecordRequest {
  page: number;
  pageLimit: number;
}

// 📌 取得贈禮詳細資訊的請求參數
export interface GetGiftDetailRequest {
  transactionID: number; // 要查詢的贈禮交易 ID
}

// 📌 贈禮詳細資訊的回傳格式（這裡需根據實際 API 回傳欄位調整）
export interface GiftDetailResponse {
  dateTime: string;
  fee: number;
  gameCoin: number;
  otherSideID: number;
  otherSideName: string;
  transactionID: number;
  type: string;
}
// 📌 送禮配額資料型別
export interface GiftQuotaResponse {
  dayLimit: number; // 每日送禮上限
  todaySendGameCoin: number; // 今日已送出金幣
  playerSendSafeGameCoin: number; // 玩家可安全送出的金幣
  freezeCoin: number; // 已凍結的金幣
  reserveCoin: number; // 保留金幣（不可送出）
}
// 發送贈禮請求格式
export interface SendGiftRequest {
  receiverUID: string;
  gameCoin: number;
  content: string;
}

// 發送贈禮回應格式（依實際情況調整）
export interface SendGiftResponse {
  success: boolean;
  message?: string;
}
// 📌 單筆「凍結紀錄」的資料格式
export interface FreezeCoinRecord {
  freezeCoin: number; // 凍結的金幣數量
  expireAt: string; // 到期時間（ISO 時間字串）
}
