import { DataAdapter } from "./base";
import {
  UserDataModel,
  ForgetPasswordSendCodeModel,
  ForgotPasswordTokenModel,
  FavoritePlayerModel,
  FollowerItemModel
} from "@/models/user.model";
import {
  LoginResponse,
  ForgetPasswordSendCodeResponse,
  ForgotPasswordTokenResponse,
  FavoritePlayerResponse,
  FollowerItemResponse
} from "@/types/user.type";

/**
 * 使用者資訊的資料轉換
 * DataAdapter是一個介面，裡面有兩個方法，分別是 adapt 和 adaptMany。
 * DataAdapter定義好了這個東西會有兩個功能，那兩個功能內的參數和回傳值都是自己定義的。
 * 其中運用了DIP、DI、OCP的概念，有些抽象，需要花一些時間理解。
 */
export class UserAdapter implements DataAdapter<LoginResponse, UserDataModel> {
  /**
   * 單一資料進行處理 函式內可以改成自己的邏輯
   * {{ apiData }} 是從後端 API 取得的資料
   * {{ UserDataModel }} 是轉換後的資料格式
   */
  adapt(apiData: LoginResponse): UserDataModel {
    // 資料處理的部分在這個區塊
    return {
      playerUID: apiData.playerUID, // 玩家唯一標識
      playerName: apiData.playerName, // 玩家名稱
      vipLevel: apiData.vipLevel, // VIP 等級
      level: apiData.level, // 玩家等級
      gameCoin: apiData.gameCoin, // 遊戲幣數量
      phone: apiData.phone, // 手機號碼 (可能為空)
      email: apiData.email, // 電子郵件 (可能為空)
      birthday: apiData.birthday, // 生日 (可能為空)
      renameTimes: apiData.renameTimes //更改名字次數
    };
  }

  // 陣列資料進行處理 不限定陣列，由自己定義。主要是處理多筆資料
  adaptMany(apiDataArray: LoginResponse[]): UserDataModel[] {
    return apiDataArray.map((item) => this.adapt(item));
  }
}

// 當定義好後，透過 new 來建立一個實例供外部使用
export const userAdapterService = new UserAdapter();

//忘記密碼傳送SMS Code
export class ForgetPasswordSendCodeAdapter
  implements
    DataAdapter<ForgetPasswordSendCodeResponse, ForgetPasswordSendCodeModel>
{
  adapt(apiData: ForgetPasswordSendCodeResponse): ForgetPasswordSendCodeModel {
    // 資料處理的部分在這個區塊
    return {
      prefix: apiData.prefix,
      code: apiData.code,
      expireAt: apiData.expireAt,
      refreshTime: apiData.refreshTime
    };
  }

  // 陣列資料進行處理 不限定陣列，由自己定義。主要是處理多筆資料
  adaptMany(
    apiDataArray: ForgetPasswordSendCodeResponse[]
  ): ForgetPasswordSendCodeModel[] {
    return apiDataArray.map((item) => this.adapt(item));
  }
}
export const useForgetPasswordSMSAdapter = new ForgetPasswordSendCodeAdapter();

//忘記密碼傳送6位數驗證碼
export class ForgetPasswordAdapter
  implements DataAdapter<ForgotPasswordTokenResponse, ForgotPasswordTokenModel>
{
  adapt(apiData: ForgotPasswordTokenResponse): ForgotPasswordTokenModel {
    // 資料處理的部分在這個區塊
    return {
      token: apiData.token
    };
  }

  // 陣列資料進行處理 不限定陣列，由自己定義。主要是處理多筆資料
  adaptMany(
    apiDataArray: ForgotPasswordTokenResponse[]
  ): ForgotPasswordTokenModel[] {
    return apiDataArray.map((item) => this.adapt(item));
  }
}

export class FavoritePlayerAdapter
  implements DataAdapter<FavoritePlayerResponse, FavoritePlayerModel>
{
  adapt(apiData: FavoritePlayerResponse): FavoritePlayerModel {
    return {
      id: apiData.id,
      playerID: apiData.playerInfo.playerID,
      playerUID: apiData.playerInfo.playerUID,
      playerName: apiData.playerInfo.playerName,
      vipLevel: apiData.playerInfo.vipLevel,
      level: apiData.playerInfo.level,
      gameCoin: apiData.playerInfo.gameCoin,
      phone: apiData.playerInfo.phone,
      email: apiData.playerInfo.email,
      birthday: apiData.playerInfo.birthday,
      isPinned: apiData.isPinned,
      createdAt: apiData.createdAt,
      pinnedAt: apiData.pinnedAt
    };
  }

  adaptMany(apiDataArray: FavoritePlayerResponse[]): FavoritePlayerModel[] {
    return apiDataArray.map((item) => this.adapt(item));
  }
}

// 📌 Follower 資料轉換器
class FollowerAdapter
  implements DataAdapter<FollowerItemResponse, FollowerItemModel>
{
  // 單筆資料轉換邏輯
  adapt(apiData: FollowerItemResponse): FollowerItemModel {
    return {
      id: apiData.playerID, // 從 playerID 對應為前端 id
      name: apiData.playerName, // 對應名稱
      isPinned: apiData.pin, // 是否已置頂
      createdTime: apiData.createdAt, // 建立時間
      vip: apiData.vipLevel // VIP 等級
    };
  }

  // 多筆資料轉換（可選）
  adaptMany(apiDataArray: FollowerItemResponse[]): FollowerItemModel[] {
    return apiDataArray.map((item) => this.adapt(item));
  }
}

export const useForgetPasswordAdapter = new ForgetPasswordAdapter();
export const FavoritePlayerAdapterService = new FavoritePlayerAdapter();
export const followerAdapterService = new FollowerAdapter();
