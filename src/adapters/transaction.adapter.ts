import { DataAdapter } from "./base";
import {
  StoreRecordModel,
  GiftRecordModel,
  GiftDetailModel,
  GiftQuotaModel
} from "@/models/transaction.model";
import {
  StoreRecord,
  GiftRecord,
  GiftDetailResponse,
  GiftQuotaResponse
} from "@/types/transaction.type";

/**
 * 🎯 適配器（Adapter）設計模式的目的：
 * 當後端資料格式與前端展示所需格式不一致時，
 * 中介層負責轉換 API 原始資料為前端友善的格式，降低耦合度。
 * 若未來後端格式變動，只需修改這層即可，不影響畫面邏輯。
 */

// ✅ 處理商城紀錄的轉換邏輯
export class StoreRecordAdapter
  implements DataAdapter<StoreRecord, StoreRecordModel>
{
  adapt(apiData: StoreRecord): StoreRecordModel {
    return {
      transactionID: apiData.transactionID,
      type: apiData.type,
      gameCoin: apiData.gameCoin,
      dateTime: apiData.dateTime
    };
  }

  adaptMany(apiDataArray: StoreRecord[]): StoreRecordModel[] {
    return apiDataArray.map((item) => this.adapt(item));
  }
}

// ✅ 處理禮物紀錄的轉換邏輯
export class GiftRecordAdapter
  implements DataAdapter<GiftRecord, GiftRecordModel>
{
  adapt(apiData: GiftRecord): GiftRecordModel {
    return {
      transactionID: apiData.transactionID,
      type: apiData.type,
      otherSideID: apiData.otherSideID,
      otherSideName: apiData.otherSideName,
      dateTime: apiData.dateTime
    };
  }

  adaptMany(apiDataArray: GiftRecord[]): GiftRecordModel[] {
    return apiDataArray.map((item) => this.adapt(item));
  }
}
export class GiftDetailAdapter
  implements DataAdapter<GiftDetailResponse, GiftDetailModel>
{
  adapt(apiData: GiftDetailResponse): GiftDetailModel {
    return {
      dateTime: apiData.dateTime,
      fee: apiData.fee,
      gameCoin: apiData.gameCoin,
      otherSideID: apiData.otherSideID,
      otherSideName: apiData.otherSideName,
      transactionID: apiData.transactionID,
      type: apiData.type
    };
  }
}

export class GiftQuotaAdapter
  implements DataAdapter<GiftQuotaResponse, GiftQuotaModel>
{
  adapt(apiData: GiftQuotaResponse): GiftQuotaModel {
    return {
      dailyLimit: apiData.dayLimit,
      sentToday: apiData.todaySendGameCoin,
      playerSendSafeGameCoin: apiData.playerSendSafeGameCoin,
      frozen: apiData.freezeCoin,
      reserved: apiData.reserveCoin,
      remainingGiftAmount: apiData.dayLimit - apiData.todaySendGameCoin // ✅ 新增欄位
    };
  }
}

// ✅ 凍結紀錄的轉換器（Adapter）
export class FreezeCoinAdapter
  implements DataAdapter<FreezeCoinRecord, FreezeCoinModel>
{
  adapt(apiData: FreezeCoinRecord): FreezeCoinModel {
    return {
      freezeCoin: apiData.freezeCoin, // 對應後端 freezeCoin
      expireAt: apiData.expireAt // 直接保留時間字串，前端可自行格式化
    };
  }

  adaptMany(apiDataArray: FreezeCoinRecord[]): FreezeCoinModel[] {
    return apiDataArray.map((item) => this.adapt(item));
  }
}

// ✅ 匯出服務實例供使用
export const StoreRecordAdapterService = new StoreRecordAdapter();
export const GiftRecordAdapterService = new GiftRecordAdapter();
export const GiftDetailAdapterService = new GiftDetailAdapter();
export const GiftQuotaAdapterService = new GiftQuotaAdapter();
export const FreezeCoinAdapterService = new FreezeCoinAdapter();
