import { request } from "@/axios"; // ✅ 使用封裝過的 request 方法
import { ResponseData } from "@/types/global";
import {
  NewsResponse,
  NewsDetailResponse,
  GetNewsListRequest,
  GetNewsDetailRequest
} from "@/types/notice.type";

// 📌 取得新聞列表 API（優化為物件傳參）
export const getNewsList = async (
  payload: GetNewsListRequest
): Promise<ResponseData<NewsResponse[]>> => {
  return request.get<ResponseData<NewsResponse[]>>("/api/notice/news", {
    params: payload
  });
};

// 📌 取得新聞詳細內容 API（優化為物件傳參）
export const getNewsDetail = async (
  payload: GetNewsDetailRequest
): Promise<ResponseData<NewsDetailResponse>> => {
  return request.get<ResponseData<NewsDetailResponse>>(
    `/api/notice/${payload.noticeID}/detail`,
    { params: { noticeID: payload.noticeID } }
  );
};
