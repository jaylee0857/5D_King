// 📁 src/apis/transaction.api.ts
import { request } from "@/axios"; // 封裝好的 axios 方法
import { ResponseData } from "@/types/global"; // 統一 API 回應格式
import {
  GiftRecord,
  GetGiftRecordRequest,
  StoreRecord,
  GetStoreRecordRequest,
  GetGiftDetailRequest,
  GiftDetailResponse,
  GiftQuotaResponse,
  SendGiftRequest,
  SendGiftResponse
} from "@/types/transaction.type";

// 📌 取得「禮物交易紀錄」的 API
export const getGiftRecord = async (
  payload: GetGiftRecordRequest
): Promise<ResponseData<GiftRecord[]>> => {
  return request.get<ResponseData<GiftRecord[]>>(
    "/api/transaction/gift/record",
    {
      params: payload
    }
  );
};

// 📌 取得「商城購買紀錄」的 API
export const getStoreRecord = async (
  payload: GetStoreRecordRequest
): Promise<ResponseData<StoreRecord[]>> => {
  return request.get<ResponseData<StoreRecord[]>>(
    "/api/transaction/store/record",
    {
      params: payload
    }
  );
};

// 📌 取得單筆贈禮紀錄詳細資訊
export const getGiftDetail = async (
  payload: GetGiftDetailRequest
): Promise<ResponseData<GiftDetailResponse>> => {
  return request.get<ResponseData<GiftDetailResponse>>(
    "/api/transaction/gift/detail",
    {
      params: payload
    }
  );
};

// 📌 取得送禮配額資訊
export const getGiftQuota = async (): Promise<
  ResponseData<GiftQuotaResponse>
> => {
  return request.get<ResponseData<GiftQuotaResponse>>(
    "/api/transaction/gift/quota"
  );
};
export const sendGift = async (
  payload: SendGiftRequest
): Promise<ResponseData<SendGiftResponse>> => {
  return request.post<ResponseData<SendGiftResponse>>(
    "/api/transaction/gift/send",
    payload
  );
};
// 📌 取得「凍結金幣列表」的 API
export const getFreezeCoinList = async (): Promise<
  ResponseData<FreezeCoinRecord[]>
> => {
  return request.get<ResponseData<FreezeCoinRecord[]>>(
    "/api/transaction/gift/freeze_list"
  );
};
