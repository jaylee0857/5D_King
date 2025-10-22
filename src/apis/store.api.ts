import { request } from "@/axios";
import { ResponseData } from "@/types/global";
import {
  ProductsResponse,
  DiscountedProductsResponse,
  StorePurchaseRequest,
  StorePurchaseResponse,
  StorePaymentResponse
} from "@/types/store.type";

// 使用封裝過的 request 方法來獲取產品列表
export const getProduct = async (): Promise<
  ResponseData<ProductsResponse[]>
> => {
  return request.get<ResponseData<ProductsResponse[]>>(
    "/api/store/product/list"
  );
};

// 使用封裝過的 request 方法來獲取折扣產品列表
export const getDiscountedProducts = async (): Promise<
  ResponseData<DiscountedProductsResponse[]>
> => {
  return request.get<ResponseData<DiscountedProductsResponse[]>>(
    "/api/store/limited/product/list"
  );
};

export const purchaseStoreProduct = async (
  payload: StorePurchaseRequest
): Promise<ResponseData<StorePurchaseResponse>> => {
  return request.post<ResponseData<StorePurchaseResponse>>(
    "/api/store/product",
    payload
  );
};
export const getStorePaymentList = async (): Promise<
  ResponseData<StorePaymentResponse[]>
> => {
  return request.get<ResponseData<StorePaymentResponse[]>>(
    "/api/store/payment/list"
  );
};
