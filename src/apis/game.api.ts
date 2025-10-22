import { request } from "@/axios";
import { ResponseData } from "@/types/global";
import { GameResponse } from "@/types/game.type";

// 📌 取得遊戲說明資料
export const getGames = async (): Promise<ResponseData<GameResponse>> => {
  return request.get<ResponseData<GameResponse>>("/api/game/info");
};
