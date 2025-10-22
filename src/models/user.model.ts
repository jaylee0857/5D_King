export interface UserDataModel {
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
export interface ForgetPasswordSendCodeModel {
  prefix: string;
  code: string;
  expireAt: string;
  refreshTime: number;
}

export interface ForgotPasswordModel {
  account: string;
  countryCode: string;
  phone: string;
  smsCode: string;
}

export interface ForgotPasswordTokenModel {
  token: string;
}

export interface ChangePasswordModel {
  success: boolean;
}

export interface FavoritePlayerModel {
  id: number;
  playerID: number;
  playerUID: string;
  playerName: string;
  vipLevel: number;
  level: number;
  gameCoin: number;
  phone: string;
  email: string;
  birthday: string;
  isPinned: boolean;
  createdAt: string;
  pinnedAt: string;
}
// 📌 Follower 模型（轉換後的前端資料格式）
export interface FollowerItemModel {
  id: number; // 玩家 ID
  name: string; // 玩家名稱
  isPinned: boolean; // 是否置頂
  createdTime: string; // 追蹤時間
  vip: number; // VIP 等級
}
