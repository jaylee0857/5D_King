import { request } from "@/axios";
import { ResponseData } from "@/types/global";
import { SocialMediaLinks } from "@/types/system.type";

// 📌 取得遊戲說明資料
export const getLink = async (): Promise<ResponseData<SocialMediaLinks>> => {
  return request.get<ResponseData<SocialMediaLinks>>("/api/social/link");
};
