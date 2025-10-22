import { DataAdapter } from "@/adapters/base";
import { SocialMediaLinksResponse } from "@/types/system.type";
import { SocialMediaLinksModel } from "@/models/system.model";
//忘記密碼傳送6位數驗證碼
export class LinksAdapter
  implements DataAdapter<SocialMediaLinksResponse, SocialMediaLinksModel>
{
  adapt(apiData: SocialMediaLinksResponse): SocialMediaLinksModel {
    // 資料處理的部分在這個區塊
    return {
      qrcode: apiData.qrCode,
      ios: apiData.appStore || "https://www.apple.com/tw/app-store/",
      android:
        apiData.googlePlay ||
        "https://play.google.com/store/games?hl=zh_TW&pli=1",
      facebook: apiData.facebook || "https://m.facebook.com/eatfood2010/",
      instagram: apiData.instagram || "https://www.instagram.com/",
      youtube: apiData.youtube || "https://www.youtube.com/",
      line: apiData.line || "https://www.line.me/tw/",
      tiktok: apiData.tikTok || "https://www.tiktok.com/zh-Hant-TW/"
    };
  }
}
export const useLinkAdapter = new LinksAdapter();
