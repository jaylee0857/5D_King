import { request } from "@/axios";
import { ResponseData } from "@/types/global";
import {
  SupportFeedBackRequest,
  SupportFeedBackResponse
} from "@/types/support.type";

// 📌 發送使用者意見回饋 API
export const supportFeedBack = async (
  payload: SupportFeedBackRequest
): Promise<ResponseData<SupportFeedBackResponse>> => {
  return request.post<ResponseData<SupportFeedBackResponse>>(
    "/api/support/feedback",
    payload,
    {
      isFormData: true
    }
  );
};
