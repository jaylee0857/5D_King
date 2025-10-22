import { DataAdapter } from "./base";
import { NewsModel, NewsDetailModel } from "@/models/notice.model";
import { NewsResponse, NewsDetailResponse } from "@/types/notice.type";
import { generateDateString } from "@/utils/date";

/**
 * 使用者資訊的資料轉換
 * DataAdapter是一個介面，裡面有兩個方法，分別是 adapt 和 adaptMany。
 * DataAdapter定義好了這個東西會有兩個功能，那兩個功能內的參數和回傳值都是自己定義的。
 * 其中運用了DIP、DI、OCP的概念，有些抽象，需要花一些時間理解。
 */
export class NewsAdapter implements DataAdapter<NewsResponse, NewsModel> {
  /**
   * 單一資料進行處理 函式內可以改成自己的邏輯
   * {{ apiData }} 是從後端 API 取得的資料
   * {{ NewsModel }} 是轉換後的資料格式
   */
  adapt(apiData: NewsResponse, index: number): NewsModel {
    // 資料處理的部分在這個區塊
    return {
      noticeID: apiData.noticeID,
      title: apiData.title,
      tag: apiData.tag,
      createdAt: apiData.createdAt,
      endTime: apiData.endTime || generateDateString(index)
    };
  }

  // 陣列資料進行處理 不限定陣列，由自己定義。主要是處理多筆資料
  adaptMany(apiDataArray: NewsResponse[]): NewsModel[] {
    return apiDataArray.map((item, index) => this.adapt(item, index));
  }
}
export class NewsDetailAdapter
  implements DataAdapter<NewsDetailResponse, NewsDetailModel>
{
  /**
   * 單一資料進行處理 函式內可以改成自己的邏輯
   * {{ apiData }} 是從後端 API 取得的資料
   * {{ NewsModel }} 是轉換後的資料格式
   */
  adapt(apiData: NewsDetailResponse): NewsDetailModel {
    // 資料處理的部分在這個區塊
    return {
      noticeID: apiData.noticeID,
      tag: apiData.tag,
      title: apiData.title,
      content: apiData.content,
      startTime: apiData.startTime,
      endTime: apiData.endTime || "2025-01-17T10:55:39+08:00",
      createdAt: apiData.createdAt,
      prevID: apiData.prevID,
      nextID: apiData.nextID
    };
  }

  // 陣列資料進行處理 不限定陣列，由自己定義。主要是處理多筆資料
  adaptMany(apiDataArray: NewsDetailResponse[]): NewsDetailModel[] {
    return apiDataArray.map((item) => this.adapt(item));
  }
}
// 當定義好後，透過 new 來建立一個實例供外部使用
export const NewsDetailAdapterService = new NewsDetailAdapter();
// 當定義好後，透過 new 來建立一個實例供外部使用
export const NewsAdapterService = new NewsAdapter();
