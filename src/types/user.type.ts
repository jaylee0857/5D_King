import { ResponseData } from "@/types/global";
export interface BaseUserData {
  playerUID: string; // 玩家唯一標識
  playerName: string; // 玩家名稱
  vipLevel: number; // VIP 等級
  level: number; // 玩家等級
  gameCoin: number; // 遊戲幣數量
  phone: string; // 手機號碼 (可能為空)
  email: string; // 電子郵件 (可能為空)
  birthday: string; // 生日 (可能為空)
  renameTimes: number; //更改名字次數
}

// 使用者資料、綁定手機、綁定mail成功時都會回傳該格式資料
export interface UserDataResponse extends BaseUserData {
  playerID: number;
}

// 📌 登入請求的參數格式
export interface LoginRequest {
  account: string; // 使用者帳號
  password: string; // 使用者密碼
}

// 📌 playerUID 取得玩家資訊的請求參數格式
export interface GetPlayerInfoRequest {
  playerUID: string;
}

// 📌 登入 API 的回應格式
export interface LoginResponse extends BaseUserData {
  token: string; // JWT 令牌
}

// 綁定mail時傳送的簡訊碼
export interface SendMailOrSmsResponse {
  success: boolean;
}

export interface BindMailResponse extends BaseUserData {
  playerID: number;
}

// 📌 忘記密碼時填入新密碼的回傳格式
export interface ForgotPasswordNewPasswordResponse {
  success: boolean;
}
// 📌 忘記密碼時簡訊回傳格式
export interface ForgetPasswordSendCodeResponse {
  prefix: string;
  code: string;
  expireAt: string;
  refreshTime: number;
}
export interface ForgetPasswordSendCodeRequest {
  account: string;
  countryCode: string;
  phone: string;
}
// 📌 填入忘記密碼的帳號與資訊回傳格式
export interface ForgotPasswordTokenResponse {
  token: string;
}
export interface ForgetPasswordResponse {
  account: string;
  countryCode: string;
  phone: string;
  smsCode: string;
}

export interface ChangePasswordRequest {
  password: string;
  token: string;
}
export interface ChangePasswordResponse {
  success: boolean;
}
// ✅ 更新玩家名稱請求格式
export interface UpdatePlayerNameRequest {
  playerName: string;
}

export type UpdatePlayerNameResponse = UserDataResponse;

// ✅ 發送驗證碼的請求
export interface BindPhoneSendCodeRequest {
  countryCode: string;
  phone: string;
}

// ✅ 發送驗證碼的回應
export interface BindPhoneSendCodeResponse {
  success: boolean;
}

// ✅ 綁定手機的請求
export interface BindPhoneRequest {
  countryCode: string;
  phone: string;
  smsCode: string;
}

// ✅ 綁定手機的回應 → 回傳完整使用者資料
export type BindPhoneResponse = UserDataResponse;

// 發送 Email 驗證碼請求
export interface SendBindEmailCodeRequest {
  email: string;
}

// 發送 Email 驗證碼回應
export interface SendBindEmailCodeResponse {
  prefix: string;
  code: string;
  expireAt: string;
  refreshTime: number;
}

// 綁定 Email 請求
export interface BindEmailRequest {
  email: string;
  emailCode: string;
}

// 綁定 Email 回傳資料與使用者資訊一致
export type BindEmailResponse = UserDataResponse;

// ✅ 更新生日請求格式
export interface UpdateBirthdayRequest {
  birthday: string; // 例如："2025/01/01"
}

export type UpdateBirthdayResponse = UserDataResponse;

export interface UpdatePasswordRequest {
  oldPassword: string;
  newPassword: string;
}

export interface UpdatePasswordResponse {
  success: boolean;
}

// 📌 根據玩家名稱查詢，回傳資料格式
export interface PlayerInfoByNameResponse {
  playerID: number; // 玩家數字 ID
  playerUID: string; // 玩家 UID（唯一）
  playerName: string; // 玩家名稱
  vipLevel: number; // VIP 等級
  level: number; // 等級
  gameCoin: number; // 遊戲金幣
  phone: string; // 手機號碼
  email: string; // 電子郵件
  birthday: string; // 生日（格式 yyyy/MM/dd）
}
export interface FavoritePlayerResponse {
  id: number;
  playerInfo: PlayerInfoByNameResponse; // ✅ 重複使用已定義型別
  isPinned: boolean;
  createdAt: string;
  pinnedAt: string;
}

// 📌 設定常用名單請求格式
export interface UpdateFavoritePlayerRequest {
  targetID: number;
  status: boolean;
}

// 📌 設定常用名單回應格式（回傳整個常用名單陣列）
export type UpdateFavoritePlayerResponse = ResponseData<FavoritePlayerResponse>;

// 📌 取得粉絲列表的回傳資料格式
export interface FollowerItemResponse {
  playerID: number; // 玩家 ID
  playerName: string; // 玩家名稱
  pin: boolean; // 是否已置頂
  createdAt: string; // 追蹤時間
  vipLevel: number; // VIP 等級
}

// 📌 API 回傳 Response 格式（套用全域統一格式）
export type FollowerListResponse = ResponseData<FollowerItemResponse[]>;
