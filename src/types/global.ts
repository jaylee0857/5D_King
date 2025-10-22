// 📌 分頁資訊介面：適用於需要分頁的 API 回應
export interface Pagination {
  page: number; // 當前頁數
  pageLimit: number; // 每頁顯示筆數
  totalPages: number; // 總頁數
  totalCount: number; // 總資料筆數
}

// 📌 成功的 API 回應格式
export interface SuccessResponse<T> {
  errorCode: 0; // 成功時，errorCode 必定為 0
  errorMessage: ""; // 成功時不會有錯誤訊息
  serverName?: string; // 伺服器名稱（可選，用於偵錯）
  executionTime?: string; // API 執行時間（可選）
  paginate?: Pagination; // 分頁資訊（可選，僅適用於列表 API）
  data: T; // 主要回傳的資料，成功時必定存在
}

// 📌 失敗的 API 回應格式
export interface ErrorResponse {
  errorCode: number; // 失敗時，errorCode 為非 0 的數值（例如 4001、5001）
  errorMessage: string; // 失敗時的錯誤訊息
  data?: null;
  paginate?: Pagination; // 分頁資訊（可選，僅適用於列表 API）
  serverName?: string; // 伺服器名稱（可選，便於追蹤錯誤來源）
  executionTime?: string; // API 執行時間（可選）
  status?: number; // HTTP 狀態碼（可選，例如 400, 500）
  message?: string; // 伺服器回應的詳細錯誤描述（某些 API 會用 `message` 而非 `errorMessage`）
  originalError?: unknown; // 可能的原始錯誤對象（例如 `axios` 錯誤資訊，便於 debug）
}

// 📌 統一 API 回應格式
// - 成功時，回應 `SuccessResponse<T>`（確保 `data` 一定存在）
// - 失敗時，回應 `ErrorResponse`（確保 `data` 不會錯誤地存在）
export type ResponseData<T> = SuccessResponse<T> | ErrorResponse;
