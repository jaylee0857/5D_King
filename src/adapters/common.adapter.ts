import { DataAdapter } from "./base";
import { PaginationModel } from "@/models/common.modal";
import { PaginationResponse } from "@/types/common.type";

/**
 * 分頁資訊的資料轉換適配器
 * 將 API 返回的 `PaginationResponse` 轉換成 `PaginationModel`
 */
export class PaginationAdapter
  implements DataAdapter<PaginationResponse, PaginationModel>
{
  /**
   * 單一資料轉換
   * @param apiData - API 回應的分頁資訊
   * @returns PaginationModel - 轉換後的前端使用格式
   */
  adapt(apiData: PaginationResponse): PaginationModel {
    return {
      page: apiData.page,
      pageLimit: apiData.pageLimit,
      totalPages: apiData.totalPages,
      totalCount: apiData.totalCount
    };
  }

  /**
   * 陣列資料轉換 (通常不會有多個分頁資訊，但保留這個方法以符合 `DataAdapter` 介面)
   * @param apiDataArray - API 回應的分頁資訊陣列
   * @returns PaginationModel[] - 轉換後的前端使用格式陣列
   */
  adaptMany(apiDataArray: PaginationResponse[]): PaginationModel[] {
    return apiDataArray.map((item) => this.adapt(item));
  }
}

// ✅ 建立單例，供外部使用
export const PaginationAdapterService = new PaginationAdapter();
