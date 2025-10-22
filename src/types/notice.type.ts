// 📌 新聞列表單筆資料格式
export interface NewsResponse {
  noticeID: number; // 新聞 ID
  title: string; // 標題
  tag: string; // 分類標籤
  createdAt: string; // 建立時間（顯示用）
  endTime: string; // 公告結束時間（顯示用）
}

// 📌 新聞詳細內容格式
export interface NewsDetailResponse {
  noticeID: number; // 新聞 ID
  tag: string; // 分類標籤
  title: string; // 標題
  content: string; // 詳細內容（可能含 HTML）
  startTime: string; // 公告開始時間
  endTime: string; // 公告結束時間
  createdAt: string; // 建立時間
  prevID: number | null; // 前一則新聞 ID（若無則為 null）
  nextID: number | null; // 下一則新聞 ID（若無則為 null）
}

// 📌 取得新聞列表的請求參數格式
export interface GetNewsListRequest {
  page: number; // 頁碼（從 1 開始）
  pageLimit: number; // 每頁顯示數量
}

// 📌 取得新聞詳細內容的請求參數格式
export interface GetNewsDetailRequest {
  noticeID: number; // 要查詢的公告 ID
}
