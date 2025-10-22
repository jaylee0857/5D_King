import { DataAdapter } from "./base";
import {
  ProductModel,
  StorePaymentModel,
  LimitedProductsModel
} from "@/models/store.model";
import {
  ProductsResponse,
  DiscountedProductsResponse,
  StorePaymentResponse
} from "@/types/store.type";
import { STORE_DISABLE_REASON } from "@/contants/store.contant";

/**
 * 使用者資訊的資料轉換
 * DataAdapter是一個介面，裡面有兩個方法，分別是 adapt 和 adaptMany。
 * DataAdapter定義好了這個東西會有兩個功能，那兩個功能內的參數和回傳值都是自己定義的。
 * 其中運用了DIP、DI、OCP的概念，有些抽象，需要花一些時間理解。
 */
export class ProductAdapter
  implements DataAdapter<ProductsResponse, ProductModel>
{
  /**
   * 單一資料進行處理 函式內可以改成自己的邏輯
   * {{ apiData }} 是從後端 API 取得的資料
   * {{ UserDataModel }} 是轉換後的資料格式
   */
  adapt({
    shopID,
    itemID,
    itemName,
    remark,
    price
  }: ProductsResponse): ProductModel {
    // 資料處理的部分在這個區塊
    return {
      shopID: shopID,
      itemID: itemID,
      itemName: itemName,
      remark: remark,
      price: price
    };
  }
  // 陣列資料進行處理 不限定陣列，由自己定義。主要是處理多筆資料
  adaptMany(apiDataArray: ProductsResponse[]): ProductModel[] {
    return apiDataArray.map((item) => this.adapt(item));
  }
}
// 限時商品
export class DiscountedProductsAdapter
  implements DataAdapter<DiscountedProductsResponse, LimitedProductsModel>
{
  /**
   * 單一資料進行處理 函式內可以改成自己的邏輯
   * {{ apiData }} 是從後端 API 取得的資料
   * {{ UserDataModel }} 是轉換後的資料格式
   */
  adapt({
    itemID,
    itemName,
    remark,
    price,
    image,
    endTime,
    startTime,
    enable,
    nextTime,
    disableReason
  }: DiscountedProductsResponse): LimitedProductsModel {
    // 資料處理的部分在這個區塊
    return {
      itemID: itemID,
      itemName: itemName,
      remark: remark,
      price: price,
      image: image,
      endTime: endTime,
      startTime: startTime,
      enable: enable,
      disableReason: enable
        ? ""
        : STORE_DISABLE_REASON[1] || STORE_DISABLE_REASON[disableReason],
      nextTime: enable ? nextTime : ""
    };
  }
  // 陣列資料進行處理 不限定陣列，由自己定義。主要是處理多筆資料
  adaptMany(
    apiDataArray: DiscountedProductsResponse[]
  ): LimitedProductsModel[] {
    return apiDataArray.map((item) => this.adapt(item));
  }
}

// 付款方式資料轉換
export class StorePaymentAdapter
  implements DataAdapter<StorePaymentResponse, StorePaymentModel>
{
  adapt(apiData: StorePaymentResponse): StorePaymentModel {
    return {
      name: apiData.name,
      bonus: apiData.bonusGameCoin,
      cardTypes: apiData.creditCard ?? [],
      virtualCurrencyTypes: apiData.virtualCurrency ?? [],
      type: apiData.creditCard
        ? "creditCard"
        : apiData.virtualCurrency
          ? "virtualCurrency"
          : "unknown",
      bonusGameCoin: apiData?.bonusGameCoin ?? 0
    };
  }

  adaptMany(apiDataArray: StorePaymentResponse[]): StorePaymentModel[] {
    return apiDataArray.map((item) => this.adapt(item));
  }
}
// 當定義好後，透過 new 來建立一個實例供外部使用
export const storeDiscountedProductsAdapter = new DiscountedProductsAdapter();
export const storeProductAdapter = new ProductAdapter();
export const StorePaymentAdapterService = new StorePaymentAdapter();
