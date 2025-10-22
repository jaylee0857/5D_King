// 📌 使用者意見回饋 - 請求資料格式
export interface SupportFeedBackRequest {
  name: string; // 使用者名稱
  phone: string; // 聯絡電話
  email: string; // 使用者電子郵件
  message: string; // 意見內容
  images?: File[]; // 附加圖片（最多 5 張，每張不超過 2MB，可選）
}

// 📌 使用者意見回饋 - 回應資料格式
export interface SupportFeedBackResponse {
  success: boolean; // 是否成功送出
}
